import "server-only";

import { serviceLabel } from "@/data/services";
import { serializePayload } from "@/lib/email/payloads";
import type { Attribution } from "@/lib/security/validation";
import { blank } from "@/lib/security/validation";
import { encryptPayload } from "@/lib/security/tokens";
import { createServiceClient } from "@/lib/supabase/server";

export type InquiryInput = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  idempotencyKey: string;
  attribution: Attribution;
};

function encrypted(payload: Parameters<typeof serializePayload>[0]) {
  try {
    return encryptPayload(serializePayload(payload));
  } catch {
    return "";
  }
}

export async function storeInquiry(input: InquiryInput) {
  const supabase = createServiceClient();
  if (!supabase) return { ok: false as const, reason: "not_configured" as const };

  const service = serviceLabel(input.service);
  const { data, error } = await supabase.rpc("create_consulting_inquiry", {
    p_email: input.email,
    p_full_name: input.name,
    p_company_name: input.company,
    p_service: input.service,
    p_description: input.message,
    p_budget: input.budget,
    p_source_page: blank(input.attribution.sourcePage) || "/contact",
    p_source_article_id: blank(input.attribution.sourceArticleId) || null,
    p_utm_source: blank(input.attribution.utmSource),
    p_utm_medium: blank(input.attribution.utmMedium),
    p_utm_campaign: blank(input.attribution.utmCampaign),
    p_idempotency_key: input.idempotencyKey,
    p_notification_payload: encrypted({
      kind: "consulting_inquiry_notification",
      name: input.name,
      email: input.email.trim().toLowerCase(),
      company: input.company,
      service,
      budget: input.budget,
      description: input.message,
    }),
    p_acknowledgment_payload: encrypted({
      kind: "consulting_inquiry_acknowledgment",
      to: input.email.trim().toLowerCase(),
      name: input.name,
      service,
    }),
  });

  if (error || !data || typeof data !== "object" || !("id" in data)) {
    return { ok: false as const, reason: "failed" as const };
  }

  return { ok: true as const, created: data.created === true };
}
