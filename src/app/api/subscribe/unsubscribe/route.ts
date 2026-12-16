import { Resend } from "resend";
import { unsubscribeNewsletter } from "@/lib/repositories/subscriptions";
import { allowRequest, requestIdentifier } from "@/lib/security/rate-limit";
import { sameOrigin, tooLarge } from "@/lib/security/validation";
import { tokenSchema } from "@/lib/subscription-schema";

async function readToken(request: Request) {
  const url = new URL(request.url);
  const queryToken = url.searchParams.get("token") ?? "";
  const oneClick = request.headers.get("list-unsubscribe") === "One-Click";
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    const payload: unknown = await request.json().catch(() => null);
    const parsed = tokenSchema.safeParse(payload);
    if (parsed.success) return { token: parsed.data.token, oneClick };
  }

  return { token: queryToken, oneClick };
}

export async function POST(request: Request) {
  if (tooLarge(request, 8_000)) return new Response(null, { status: 413 });

  const { token, oneClick } = await readToken(request);
  if (!oneClick && !sameOrigin(request)) return Response.json({ ok: false, status: "invalid" }, { status: 403 });
  if (!tokenSchema.safeParse({ token }).success) {
    return Response.json({ ok: false, status: "invalid" }, { status: 400 });
  }

  const limit = await allowRequest("unsubscribe", requestIdentifier(request), 10, 60 * 60);
  if (!limit.configured) return Response.json({ ok: false, status: "unavailable" }, { status: 503 });
  if (!limit.allowed) return Response.json({ ok: false, status: "rate_limited" }, { status: 429 });

  const result = await unsubscribeNewsletter(token);
  if (!result.ok && result.reason === "not_configured") {
    return Response.json({ ok: false, status: "unavailable" }, { status: 503 });
  }
  if (!result.ok) return Response.json({ ok: false, status: "invalid" }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (apiKey && result.email) {
    const resend = new Resend(apiKey);
    await resend.contacts.update({ email: result.email, unsubscribed: true }).catch(() => undefined);
  }

  if (oneClick) return new Response(null, { status: 200 });
  return Response.json({ ok: true, status: "unsubscribed" });
}
