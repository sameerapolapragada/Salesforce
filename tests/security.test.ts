import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createHmac } from "node:crypto";
import { isCalendlyUrl, isGoogleBookingUrl } from "../src/lib/consultation.ts";
import { getGmailComposeUrl } from "../src/lib/contact-links.ts";
import { parseCalendlyWebhook, verifyCalendlySignature } from "../src/lib/calendly.ts";
import { createToken, decryptPayload, encryptPayload, hashToken, secretsMatch } from "../src/lib/security/tokens.ts";
import { categorySlug, headingSlug, pageNumber, sanitizeSearch } from "../src/lib/blog/query.ts";
import { attributionSchema } from "../src/lib/security/validation.ts";
import { contactRequestSchema } from "../src/lib/contact-schema.ts";
import { mapWebhookEvent } from "../src/lib/email/webhooks.ts";
import { verifyWebhook } from "../src/lib/email/webhooks.ts";

describe("tokens", () => {
  it("hashes tokens and round-trips encrypted payloads", () => {
    process.env.TOKEN_ENCRYPTION_KEY = Buffer.alloc(32, 9).toString("base64");
    const token = createToken();
    assert.equal(hashToken(token), hashToken(token));
    assert.notEqual(hashToken(token), token);
    const payload = encryptPayload(JSON.stringify({ token }));
    assert.equal(payload.includes(token), false);
    assert.equal(decryptPayload(payload), JSON.stringify({ token }));
  });

  it("compares secrets without accepting a different length", () => {
    assert.equal(secretsMatch("abc", "abc"), true);
    assert.equal(secretsMatch("abc", "abcd"), false);
  });
});

describe("blog query guards", () => {
  it("removes characters that would change a PostgREST filter", () => {
    assert.equal(sanitizeSearch("flow,admin' or (1)"), "flow admin or 1");
    assert.equal(categorySlug("not a slug"), "");
    assert.equal(categorySlug("flow-automation"), "flow-automation");
    assert.equal(pageNumber("-4"), 1);
    assert.equal(headingSlug("Flow & Access"), "flow-access");
  });
});

describe("attribution and inquiries", () => {
  it("rejects full URLs and unknown services", () => {
    assert.equal(attributionSchema.safeParse({ sourcePage: "https://evil.example/phish" }).success, false);
    assert.equal(attributionSchema.safeParse({ sourcePage: "/blog", utmSource: "linkedin" }).success, true);
    const rejected = contactRequestSchema.safeParse({
      name: "Ada Lovelace",
      email: "ada@example.com",
      company: "",
      service: "not-a-service",
      message: "A long enough project description.",
      idempotencyKey: "5f1b6d8e-1c2a-4b3d-9e8f-123456789abc",
    });
    assert.equal(rejected.success, false);
  });

  it("accepts a consulting inquiry without newsletter consent", () => {
    const parsed = contactRequestSchema.safeParse({
      name: "Ada Lovelace",
      email: "ada@example.com",
      company: "Analytical Engines",
      service: "flow-automation",
      budget: "$500",
      message: "A long enough project description.",
      newsletter: false,
      idempotencyKey: "5f1b6d8e-1c2a-4b3d-9e8f-123456789abc",
      sourcePage: "/contact",
    });
    assert.equal(parsed.success, true);
  });
});

describe("calendly bookings", () => {
  it("accepts only Calendly scheduling URLs", () => {
    assert.equal(isCalendlyUrl("https://calendly.com/sameera/discovery"), true);
    assert.equal(isCalendlyUrl("https://example.com/book-consult"), false);
    assert.equal(isGoogleBookingUrl("https://calendar.app.google/zdFy37eQV2Bnu88j6"), true);
    assert.equal(isGoogleBookingUrl("https://example.com/book-consult"), false);
    assert.equal(isGoogleBookingUrl("http://calendar.app.google/zdFy37eQV2Bnu88j6"), false);
    assert.equal(
      getGmailComposeUrl("sameerapolapragada@gmail.com"),
      "https://mail.google.com/mail/?view=cm&fs=1&to=sameerapolapragada%40gmail.com&su=Salesforce%20Consulting%20Inquiry",
    );
  });

  it("verifies the current Calendly signature and ignores newsletter enrollment", () => {
    process.env.CALENDLY_WEBHOOK_SIGNING_KEY = "signing-key";
    const body = JSON.stringify({
      event: "invitee.created",
      payload: {
        uri: "https://api.calendly.com/scheduled_events/evt/invitees/inv",
        email: "reader@example.com",
        name: "Ada Lovelace",
        scheduled_event: {
          start_time: "2026-12-20T15:00:00.000000Z",
          end_time: "2026-12-20T15:15:00.000000Z",
          location: { join_url: "https://meet.example.com/room" },
        },
      },
    });
    const timestamp = String(Math.floor(Date.now() / 1000));
    const signature = createHmac("sha256", "signing-key").update(`${timestamp}.${body}`).digest("hex");
    assert.equal(verifyCalendlySignature(body, `t=${timestamp},v1=${signature}`), true);
    assert.equal(verifyCalendlySignature(body, "t=1,v1=aa"), false);

    const booking = parseCalendlyWebhook(JSON.parse(body));
    assert.equal(booking?.status, "scheduled");
    assert.equal(booking?.meetingUrl, "https://meet.example.com/room");
    assert.equal("newsletter" in (booking ?? {}), false);
    assert.equal(parseCalendlyWebhook({ event: "invitee.canceled", payload: JSON.parse(body).payload })?.status, "cancelled");
    assert.equal(parseCalendlyWebhook({ event: "routing_form_submission.created", payload: {} }), null);
  });
});

describe("resend webhooks", () => {
  it("rejects a missing signature before any database write", () => {
    assert.throws(() => verifyWebhook("{}", new Headers()));
  });

  it("suppresses permanent bounces and ignores removal events", () => {
    const bounce = mapWebhookEvent({
      type: "email.bounced",
      created_at: "2026-12-13T00:00:00.000Z",
      data: {
        created_at: "2026-12-13T00:00:00.000Z",
        email_id: "email_1",
        message_id: "msg",
        from: "news@example.com",
        to: ["reader@example.com"],
        subject: "Hello",
        bounce: { message: "bad", subType: "General", type: "Permanent" },
      },
    });
    assert.equal(bounce?.p_action, "bounce");

    const removed = mapWebhookEvent({
      type: "suppression.removed",
      created_at: "2026-12-13T00:00:00.000Z",
      data: {
        id: "sup_1",
        email: "reader@example.com",
        origin: "bounce",
        source_id: null,
        created_at: "2026-12-13T00:00:00.000Z",
      },
    });
    assert.equal(removed, null);
  });

  it("does not treat a subscribed contact update as a reactivation", () => {
    const subscribed = mapWebhookEvent({
      type: "contact.updated",
      created_at: "2026-12-13T00:00:00.000Z",
      data: {
        id: "con_1",
        audience_id: "aud",
        segment_ids: [],
        created_at: "2026-12-13T00:00:00.000Z",
        updated_at: "2026-12-13T00:00:00.000Z",
        email: "reader@example.com",
        unsubscribed: false,
      },
    });
    assert.equal(subscribed, null);
  });
});
