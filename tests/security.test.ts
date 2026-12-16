import assert from "node:assert/strict";
import { describe, it } from "node:test";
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
