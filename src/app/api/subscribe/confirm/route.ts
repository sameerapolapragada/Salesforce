import { processEmailJobs } from "@/lib/email/jobs";
import { confirmNewsletter } from "@/lib/repositories/subscriptions";
import { allowRequest, requestIdentifier } from "@/lib/security/rate-limit";
import { sameOrigin, tooLarge } from "@/lib/security/validation";
import { tokenSchema } from "@/lib/subscription-schema";

export async function POST(request: Request) {
  if (!sameOrigin(request) || tooLarge(request)) {
    return Response.json({ ok: false, status: "invalid" }, { status: 400 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, status: "invalid" }, { status: 400 });
  }

  const parsed = tokenSchema.safeParse(payload);
  if (!parsed.success) return Response.json({ ok: false, status: "invalid" }, { status: 400 });

  const limit = await allowRequest("confirm_subscription", requestIdentifier(request), 10, 60 * 60);
  if (!limit.configured) return Response.json({ ok: false, status: "unavailable" }, { status: 503 });
  if (!limit.allowed) return Response.json({ ok: false, status: "rate_limited" }, { status: 429 });

  const result = await confirmNewsletter(parsed.data.token);
  if (!result.ok && result.reason === "not_configured") {
    return Response.json({ ok: false, status: "unavailable" }, { status: 503 });
  }
  if (!result.ok && result.reason === "failed") {
    return Response.json({ ok: false, status: "error" }, { status: 500 });
  }
  if (!result.ok) return Response.json({ ok: false, status: result.reason }, { status: 400 });

  await processEmailJobs(2);
  return Response.json({ ok: true, status: "confirmed" });
}
