import "server-only";

import { CONSENT_TEXT, CONSENT_VERSION } from "@/lib/newsletter";
import type { Attribution } from "@/lib/security/validation";
import { encryptPayload, createToken, hashToken } from "@/lib/security/tokens";
import { createServiceClient } from "@/lib/supabase/server";
import { serializePayload } from "@/lib/email/payloads";
import { blank } from "@/lib/security/validation";

type SubscribeInput = {
  email: string;
  firstName: string;
  attribution: Attribution;
};

export async function requestNewsletter(input: SubscribeInput) {
  const supabase = createServiceClient();
  if (!supabase) return { ok: false as const, reason: "not_configured" as const };

  const token = createToken();
  let encrypted = "";
  try {
    encrypted = encryptPayload(
      serializePayload({
        kind: "subscription_confirmation",
        to: input.email.trim().toLowerCase(),
        firstName: input.firstName.trim(),
        token,
      }),
    );
  } catch {
    return { ok: false as const, reason: "not_configured" as const };
  }

  const { data, error } = await supabase.rpc("request_subscription", {
    p_email: input.email,
    p_first_name: input.firstName,
    p_consent_text: CONSENT_TEXT,
    p_consent_version: CONSENT_VERSION,
    p_source_page: blank(input.attribution.sourcePage),
    p_source_article_id: blank(input.attribution.sourceArticleId) || null,
    p_utm_source: blank(input.attribution.utmSource),
    p_utm_medium: blank(input.attribution.utmMedium),
    p_utm_campaign: blank(input.attribution.utmCampaign),
    p_token_hash: hashToken(token),
    p_encrypted_payload: encrypted,
    p_idempotency_key: crypto.randomUUID(),
  });

  if (error || (data !== "pending" && data !== "already_active" && data !== "suppressed")) {
    return { ok: false as const, reason: "failed" as const };
  }

  return { ok: true as const, status: data };
}

export async function confirmNewsletter(token: string) {
  const supabase = createServiceClient();
  if (!supabase) return { ok: false as const, reason: "not_configured" as const };

  const tokenHash = hashToken(token);
  const recipient = await supabase.rpc("lookup_confirmation_recipient", { p_token_hash: tokenHash });
  const match = recipient.data?.[0];
  const unsubscribeToken = createToken();
  let welcome = "";
  try {
    welcome = encryptPayload(
      serializePayload({
        kind: "subscriber_welcome",
        to: match?.email ?? "not-confirmed@invalid",
        firstName: match?.first_name ?? "",
        unsubscribeToken,
      }),
    );
  } catch {
    return { ok: false as const, reason: "not_configured" as const };
  }

  const { data, error } = await supabase.rpc("confirm_subscription", {
    p_token_hash: tokenHash,
    p_unsubscribe_token_hash: hashToken(unsubscribeToken),
    p_welcome_payload: welcome,
    p_welcome_idempotency_key: crypto.randomUUID(),
    p_recipient_email: match?.email ?? "",
  });

  if (error) return { ok: false as const, reason: "failed" as const };
  if (data === "confirmed") return { ok: true as const, status: "confirmed" as const };
  if (data === "expired" || data === "used" || data === "invalid" || data === "suppressed") {
    return { ok: false as const, reason: data };
  }
  return { ok: false as const, reason: "invalid" as const };
}

export async function unsubscribeNewsletter(token: string) {
  const supabase = createServiceClient();
  if (!supabase) return { ok: false as const, reason: "not_configured" as const };

  const tokenHash = hashToken(token);
  const recipient = await supabase.rpc("lookup_unsubscribe_recipient", { p_token_hash: tokenHash });
  const { data, error } = await supabase.rpc("unsubscribe_subscription", {
    p_token_hash: tokenHash,
  });

  if (error) return { ok: false as const, reason: "failed" as const };
  if (data === "unsubscribed" || data === "already_unsubscribed") {
    return { ok: true as const, status: data, email: recipient.data ?? "" };
  }
  return { ok: false as const, reason: "invalid" as const };
}
