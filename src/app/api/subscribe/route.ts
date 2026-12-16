import { processEmailJobs } from "@/lib/email/jobs";
import { SUBSCRIBE_RESULT } from "@/lib/newsletter";
import { requestNewsletter } from "@/lib/repositories/subscriptions";
import { allowRequest, requestIdentifier } from "@/lib/security/rate-limit";
import { sameOrigin, tooLarge } from "@/lib/security/validation";
import { subscribeSchema } from "@/lib/subscription-schema";

const generic = { ok: true, message: SUBSCRIBE_RESULT };

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json({ ok: false, error: "This subscription could not be saved." }, { status: 403 });
  }
  if (tooLarge(request)) {
    return Response.json({ ok: false, error: "This subscription could not be saved." }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Check the highlighted fields and try again." }, { status: 400 });
  }

  const parsed = subscribeSchema.safeParse(payload);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Check the highlighted fields and try again." },
      { status: 400 },
    );
  }

  if (parsed.data.website?.trim()) {
    return Response.json({ ok: false, error: "This subscription could not be saved." }, { status: 400 });
  }

  const limit = await allowRequest("subscribe", requestIdentifier(request), 5, 60 * 60);
  if (!limit.configured) {
    return Response.json({ ok: false, error: "Subscriptions are not available right now." }, { status: 503 });
  }
  if (!limit.allowed) {
    return Response.json(
      { ok: false, error: "Too many attempts were made from this network. Please wait and try again." },
      { status: 429 },
    );
  }

  const result = await requestNewsletter({
    email: parsed.data.email,
    firstName: parsed.data.firstName?.trim() ?? "",
    attribution: parsed.data,
  });

  if (!result.ok && result.reason === "not_configured") {
    return Response.json({ ok: false, error: "Subscriptions are not available right now." }, { status: 503 });
  }
  if (!result.ok) {
    return Response.json({ ok: false, error: "This subscription could not be saved." }, { status: 500 });
  }

  if (result.status === "pending") {
    await processEmailJobs(2);
  }

  return Response.json(generic);
}
