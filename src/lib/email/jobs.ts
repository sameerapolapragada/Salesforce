import "server-only";

import { Resend } from "resend";
import { decryptPayload } from "@/lib/security/tokens";
import { createServiceClient } from "@/lib/supabase/server";
import type { EmailPayload } from "@/lib/email/payloads";
import { renderEmail } from "@/lib/email/templates";

const IDEMPOTENCY_WINDOW_MS = 24 * 60 * 60 * 1000;

type ClaimedJob = {
  id: string;
  subscription_id: string | null;
  email_type: string;
  idempotency_key: string;
  attempt_count: number;
  encrypted_payload: string | null;
  provider_message_id: string | null;
  created_at: string;
};

function isPayload(value: unknown): value is EmailPayload {
  if (!value || typeof value !== "object" || !("kind" in value)) return false;
  const kind = (value as { kind?: string }).kind;
  return (
    kind === "subscription_confirmation" ||
    kind === "subscriber_welcome" ||
    kind === "consulting_inquiry_notification" ||
    kind === "consulting_inquiry_acknowledgment"
  );
}

export async function processEmailJobs(limit = 8) {
  const supabase = createServiceClient();
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!supabase || !apiKey) return { processed: 0, configured: false };

  const { data, error } = await supabase.rpc("claim_email_jobs", { p_limit: limit });
  if (error || !data) return { processed: 0, configured: true };

  const resend = new Resend(apiKey);
  const jobs = data as ClaimedJob[];

  for (const job of jobs) {
    try {
      const age = Date.now() - new Date(job.created_at).getTime();
      if (job.attempt_count > 1 && age > IDEMPOTENCY_WINDOW_MS && !job.provider_message_id) {
        await supabase.rpc("fail_email_job", { p_id: job.id, p_error_code: "ambiguous_outcome" });
        continue;
      }

      if (!job.encrypted_payload) {
        await supabase.rpc("fail_email_job", { p_id: job.id, p_error_code: "missing_payload" });
        continue;
      }

      const parsed: unknown = JSON.parse(decryptPayload(job.encrypted_payload));
      if (!isPayload(parsed)) {
        await supabase.rpc("fail_email_job", { p_id: job.id, p_error_code: "invalid_payload" });
        continue;
      }

      const message = renderEmail(parsed);
      if (!message) {
        await supabase.rpc("fail_email_job", { p_id: job.id, p_error_code: "mail_not_configured" });
        continue;
      }

      const sent = await resend.emails.send(
        {
          from: message.from,
          to: message.to,
          subject: message.subject,
          html: message.html,
          text: message.text,
          replyTo: message.replyTo,
          headers: message.headers,
        },
        { idempotencyKey: job.idempotency_key },
      );

      if (sent.error || !sent.data?.id) {
        await supabase.rpc("fail_email_job", { p_id: job.id, p_error_code: "provider_failed" });
        continue;
      }

      await supabase.rpc("complete_email_job", {
        p_id: job.id,
        p_provider_message_id: sent.data.id,
      });

      if (parsed.kind === "subscriber_welcome" && job.subscription_id) {
        const contact = await resend.contacts.create({
          email: parsed.to,
          firstName: parsed.firstName || undefined,
          unsubscribed: false,
        });
        if (contact.data?.id) {
          await supabase
            .from("subscriptions")
            .update({ provider_contact_id: contact.data.id })
            .eq("id", job.subscription_id);
        }
      }
    } catch {
      await supabase.rpc("fail_email_job", { p_id: job.id, p_error_code: "processing_failed" });
    }
  }

  return { processed: jobs.length, configured: true };
}
