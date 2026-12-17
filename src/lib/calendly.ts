import { createHmac, timingSafeEqual } from "node:crypto";

const MAX_SIGNATURE_AGE_SECONDS = 180;

export function verifyCalendlySignature(rawBody: string, header: string | null) {
  const key = process.env.CALENDLY_WEBHOOK_SIGNING_KEY?.trim() ?? "";
  if (!key || !header) return false;

  const parts = new Map(
    header.split(",").map((part) => {
      const separator = part.indexOf("=");
      return [part.slice(0, separator).trim(), part.slice(separator + 1).trim()] as const;
    }),
  );
  const timestamp = parts.get("t") ?? "";
  const signature = parts.get("v1") ?? "";
  if (!/^\d+$/.test(timestamp) || !/^[a-f0-9]{64}$/i.test(signature)) return false;

  const age = Math.abs(Date.now() / 1000 - Number(timestamp));
  if (age > MAX_SIGNATURE_AGE_SECONDS) return false;

  const expected = createHmac("sha256", key).update(`${timestamp}.${rawBody}`).digest("hex");
  const left = Buffer.from(expected, "hex");
  const right = Buffer.from(signature, "hex");
  return left.length === right.length && timingSafeEqual(left, right);
}

export type ConsultationBooking = {
  providerBookingId: string;
  email: string;
  fullName: string;
  status: "scheduled" | "cancelled";
  meetingStart: string | null;
  meetingEnd: string | null;
  meetingUrl: string | null;
  serviceInterest: string | null;
};

function httpsUrl(value: unknown) {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function timestamp(value: unknown) {
  const raw = text(value, 40);
  return raw && !Number.isNaN(Date.parse(raw)) ? raw : null;
}

export function parseCalendlyWebhook(payload: unknown): ConsultationBooking | null {
  if (!payload || typeof payload !== "object") return null;
  const event = payload as { event?: unknown; payload?: unknown };
  const status = event.event === "invitee.created" ? "scheduled" : event.event === "invitee.canceled" ? "cancelled" : null;
  if (!status || !event.payload || typeof event.payload !== "object") return null;

  const body = event.payload as {
    uri?: unknown;
    email?: unknown;
    name?: unknown;
    scheduled_event?: {
      start_time?: unknown;
      end_time?: unknown;
      location?: { join_url?: unknown };
    };
    questions_and_answers?: { question?: unknown; answer?: unknown }[];
  };

  const providerBookingId = httpsUrl(body.uri);
  const email = text(body.email, 120);
  const fullName = text(body.name, 80);
  if (!providerBookingId || !email || !fullName) return null;

  const service = body.questions_and_answers?.find((item) =>
    text(item.question, 80).toLowerCase().includes("service"),
  );
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;

  return {
    providerBookingId,
    email,
    fullName,
    status,
    meetingStart: timestamp(body.scheduled_event?.start_time),
    meetingEnd: timestamp(body.scheduled_event?.end_time),
    meetingUrl: httpsUrl(body.scheduled_event?.location?.join_url),
    serviceInterest: text(service?.answer, 120) || null,
  };
}
