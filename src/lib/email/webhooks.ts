import { Resend } from "resend";
import type { WebhookEventPayload } from "resend";

export type RecordedEvent = {
  p_provider_event_id: string;
  p_provider_message_id: string;
  p_email: string;
  p_event_type: "sent" | "delivered" | "bounced" | "complained" | "failed" | "unsubscribed";
  p_occurred_at: string;
  p_action: "record" | "bounce" | "complaint" | "unsubscribe";
};

export function verifyWebhook(rawBody: string, headers: Headers) {
  const secret = process.env.RESEND_WEBHOOK_SECRET?.trim();
  const id = headers.get("svix-id")?.trim() ?? "";
  const timestamp = headers.get("svix-timestamp")?.trim() ?? "";
  const signature = headers.get("svix-signature")?.trim() ?? "";
  if (!secret || !id || !timestamp || !signature) {
    throw new Error("invalid_signature");
  }

  const resend = new Resend(process.env.RESEND_API_KEY?.trim() || "re_webhook_verify");
  return {
    id,
    event: resend.webhooks.verify({
      payload: rawBody,
      headers: { id, timestamp, signature },
      webhookSecret: secret,
    }),
  };
}

export function mapWebhookEvent(event: WebhookEventPayload): Omit<RecordedEvent, "p_provider_event_id"> | null {
  if (event.type === "email.sent" || event.type === "email.delivered" || event.type === "email.failed") {
    return {
      p_provider_message_id: event.data.email_id,
      p_email: event.data.to[0] ?? "",
      p_event_type: event.type === "email.sent" ? "sent" : event.type === "email.delivered" ? "delivered" : "failed",
      p_occurred_at: event.created_at,
      p_action: "record",
    };
  }

  if (event.type === "email.bounced") {
    const hard = event.data.bounce.type === "Permanent";
    return {
      p_provider_message_id: event.data.email_id,
      p_email: event.data.to[0] ?? "",
      p_event_type: "bounced",
      p_occurred_at: event.created_at,
      p_action: hard ? "bounce" : "record",
    };
  }

  if (event.type === "email.complained") {
    return {
      p_provider_message_id: event.data.email_id,
      p_email: event.data.to[0] ?? "",
      p_event_type: "complained",
      p_occurred_at: event.created_at,
      p_action: "complaint",
    };
  }

  if (event.type === "email.suppressed") {
    const complaint = event.data.suppressed.type.toLowerCase().includes("complaint");
    return {
      p_provider_message_id: event.data.email_id,
      p_email: event.data.to[0] ?? "",
      p_event_type: complaint ? "complained" : "bounced",
      p_occurred_at: event.created_at,
      p_action: complaint ? "complaint" : "bounce",
    };
  }

  if (event.type === "contact.updated") {
    if (!event.data.unsubscribed) return null;
    return {
      p_provider_message_id: "",
      p_email: event.data.email,
      p_event_type: "unsubscribed",
      p_occurred_at: event.created_at,
      p_action: "unsubscribe",
    };
  }

  if (event.type === "suppression.added") {
    const complaint = event.data.origin === "complaint" || event.data.origin === "manual";
    return {
      p_provider_message_id: event.data.source_id ?? "",
      p_email: event.data.email,
      p_event_type: complaint ? "complained" : "bounced",
      p_occurred_at: event.created_at,
      p_action: complaint ? "complaint" : "bounce",
    };
  }

  return null;
}
