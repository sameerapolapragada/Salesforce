import { processEmailJobs } from "@/lib/email/jobs";
import { SUBSCRIBE_RESULT } from "@/lib/newsletter";
import { requestNewsletter } from "@/lib/repositories/subscriptions";
import { allowRequest, requestIdentifier } from "@/lib/security/rate-limit";
import { sameOrigin, tooLarge } from "@/lib/security/validation";
import { resendConfirmationSchema } from "@/lib/subscription-schema";

export async function POST(request: Request) {
  if (!sameOrigin(request) || tooLarge(request)) {
    return Response.json({ ok: false, error: "A new confirmation could not be sent." }, { status: 400 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Enter a valid email address." }, { status: 400 });
  }

  const parsed = resendConfirmationSchema.safeParse(payload);
  if (!parsed.success) {
    return Response.json({ ok: false, error: "Enter a valid email address." }, { status: 400 });
  }
  if (parsed.data.website?.trim()) {
    return Response.json({ ok: true, message: SUBSCRIBE_RESULT });
  }

  const limit = await allowRequest("resend_confirmation", requestIdentifier(request), 3, 60 * 60);
  if (!limit.configured) {
    return Response.json({ ok: false, error: "A new confirmation could not be sent." }, { status: 503 });
  }
  if (!limit.allowed) {
    return Response.json({ ok: false, error: "Please wait before requesting another confirmation." }, { status: 429 });
  }

  const result = await requestNewsletter({
    email: parsed.data.email,
    firstName: "",
    attribution: { sourcePage: "/subscribe/confirm" },
  });

  if (result.ok && result.status === "pending") await processEmailJobs(2);
  if (!result.ok && result.reason === "not_configured") {
    return Response.json({ ok: false, error: "A new confirmation could not be sent." }, { status: 503 });
  }

  return Response.json({ ok: true, message: SUBSCRIBE_RESULT });
}
