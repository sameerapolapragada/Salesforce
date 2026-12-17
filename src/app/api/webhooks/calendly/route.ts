import { parseCalendlyWebhook, verifyCalendlySignature } from "@/lib/calendly";
import { createServiceClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 100_000) return new Response(null, { status: 413 });

  const signature = request.headers.get("calendly-webhook-signature");
  if (!signature) return new Response(null, { status: 401 });
  if (!process.env.CALENDLY_WEBHOOK_SIGNING_KEY?.trim()) {
    return new Response(null, { status: 503 });
  }
  if (!verifyCalendlySignature(raw, signature)) return new Response(null, { status: 401 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }

  const booking = parseCalendlyWebhook(body);
  if (!booking) return Response.json({ ok: true });

  const supabase = createServiceClient();
  if (!supabase) return new Response(null, { status: 503 });

  const { error } = await supabase.rpc("record_consultation_booking", {
    p_provider_booking_id: booking.providerBookingId,
    p_email: booking.email,
    p_full_name: booking.fullName,
    p_status: booking.status,
    p_meeting_start: booking.meetingStart,
    p_meeting_end: booking.meetingEnd,
    p_meeting_url: booking.meetingUrl ?? "",
    p_service_interest: booking.serviceInterest ?? "",
  });

  if (error) return new Response(null, { status: 500 });
  return Response.json({ ok: true });
}
