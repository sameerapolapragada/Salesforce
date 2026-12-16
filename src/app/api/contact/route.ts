import { processEmailJobs } from "@/lib/email/jobs";
import { contactRequestSchema, type ContactApiFailure, type ContactField } from "@/lib/contact-schema";
import { storeInquiry } from "@/lib/repositories/inquiries";
import { requestNewsletter } from "@/lib/repositories/subscriptions";
import { allowRequest, requestIdentifier } from "@/lib/security/rate-limit";
import { sameOrigin, tooLarge } from "@/lib/security/validation";

const fields = new Set<ContactField>(["name", "email", "company", "service", "budget", "message"]);

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json(
      { ok: false, code: "rejected", error: "This message could not be sent." } satisfies ContactApiFailure,
      { status: 403 },
    );
  }
  if (tooLarge(request)) {
    return Response.json(
      { ok: false, code: "rejected", error: "This message could not be sent." } satisfies ContactApiFailure,
      { status: 413 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { ok: false, code: "validation", error: "Check the highlighted fields and try again." } satisfies ContactApiFailure,
      { status: 400 },
    );
  }

  const parsed = contactRequestSchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors: ContactApiFailure["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && fields.has(key as ContactField) && !fieldErrors[key as ContactField]) {
        fieldErrors[key as ContactField] = issue.message;
      }
    }
    return Response.json(
      {
        ok: false,
        code: "validation",
        error: "Check the highlighted fields and try again.",
        fieldErrors,
      } satisfies ContactApiFailure,
      { status: 400 },
    );
  }

  if (parsed.data.fax?.trim()) {
    return Response.json(
      { ok: false, code: "rejected", error: "This message could not be sent." } satisfies ContactApiFailure,
      { status: 400 },
    );
  }

  const limit = await allowRequest("contact", requestIdentifier(request), 5, 15 * 60);
  if (!limit.configured) {
    return Response.json(
      { ok: false, code: "not_configured", error: "The inquiry form is not available right now." } satisfies ContactApiFailure,
      { status: 503 },
    );
  }
  if (!limit.allowed) {
    return Response.json(
      {
        ok: false,
        code: "rate_limited",
        error: "Too many messages were sent from this network. Please wait and try again.",
      } satisfies ContactApiFailure,
      { status: 429, headers: { "Retry-After": "900" } },
    );
  }

  const stored = await storeInquiry({
    name: parsed.data.name,
    email: parsed.data.email,
    company: parsed.data.company,
    service: parsed.data.service,
    budget: parsed.data.budget ?? "",
    message: parsed.data.message,
    idempotencyKey: parsed.data.idempotencyKey,
    attribution: parsed.data,
  });

  if (!stored.ok && stored.reason === "not_configured") {
    return Response.json(
      { ok: false, code: "not_configured", error: "The inquiry form is not available right now." } satisfies ContactApiFailure,
      { status: 503 },
    );
  }
  if (!stored.ok) {
    return Response.json(
      { ok: false, code: "rejected", error: "This message could not be saved. Please try again." } satisfies ContactApiFailure,
      { status: 500 },
    );
  }

  let newsletterNotice = false;
  if (parsed.data.newsletter) {
    const subscription = await requestNewsletter({
      email: parsed.data.email,
      firstName: parsed.data.name.split(/\s+/)[0] ?? "",
      attribution: { ...parsed.data, sourcePage: parsed.data.sourcePage || "/contact" },
    });
    newsletterNotice = subscription.ok;
  }

  await processEmailJobs(4);
  return Response.json({ ok: true, newsletterNotice });
}
