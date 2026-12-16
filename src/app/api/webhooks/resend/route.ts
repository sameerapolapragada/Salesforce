import { mapWebhookEvent, verifyWebhook } from "@/lib/email/webhooks";
import { createServiceClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 100_000) return new Response(null, { status: 413 });

  let verified: ReturnType<typeof verifyWebhook>;
  try {
    verified = verifyWebhook(raw, request.headers);
  } catch {
    return new Response(null, { status: 400 });
  }

  const mapped = mapWebhookEvent(verified.event);
  if (!mapped) return Response.json({ ok: true });

  const supabase = createServiceClient();
  if (!supabase) return new Response(null, { status: 503 });

  const { error } = await supabase.rpc("record_email_event", {
    p_provider_event_id: verified.id,
    ...mapped,
  });

  if (error) return new Response(null, { status: 500 });
  return Response.json({ ok: true });
}
