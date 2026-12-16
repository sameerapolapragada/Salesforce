import { siteConfig } from "@/data/site";
import type { EmailPayload } from "@/lib/email/payloads";
import { absoluteUrl } from "@/lib/site-url";

type RenderedEmail = {
  from: string;
  to: string | string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
  headers?: Record<string, string>;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function shell(title: string, body: string) {
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;background:#FAF8F5;color:#171A23;font-family:Georgia,serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#FAF8F5;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#FFFFFF;border:1px solid #E4E1DD;padding:32px;">
            <tr><td style="font-family:Inter,Arial,sans-serif;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:#165B60;">${escapeHtml(siteConfig.name)}</td></tr>
            <tr><td style="padding-top:18px;font-size:28px;line-height:1.2;color:#171A23;">${escapeHtml(title)}</td></tr>
            <tr><td style="padding-top:16px;font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.6;color:#171A23;">${body}</td></tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function button(href: string, label: string) {
  return `<p style="margin:24px 0;"><a href="${escapeHtml(href)}" style="display:inline-block;background:#165B60;color:#FFFFFF;text-decoration:none;font-family:Inter,Arial,sans-serif;font-size:14px;padding:12px 18px;">${escapeHtml(label)}</a></p>`;
}

function greeting(name: string) {
  return name ? `Hello ${escapeHtml(name)},` : "Hello,";
}

export function renderEmail(payload: EmailPayload): RenderedEmail | null {
  if (payload.kind === "subscription_confirmation") {
    const from = process.env.NEWSLETTER_FROM_EMAIL?.trim();
    if (!from) return null;
    const url = absoluteUrl(`/subscribe/confirm?token=${encodeURIComponent(payload.token)}`);
    const text = `${payload.firstName ? `Hello ${payload.firstName},` : "Hello,"}\n\nConfirm your subscription to Salesforce Insights:\n${url}\n\nThis link expires in 24 hours. If you did not request this, you can ignore the message.`;
    return {
      from,
      to: payload.to,
      subject: "Confirm your Salesforce Insights subscription",
      text,
      html: shell(
        "Confirm your subscription",
        `<p>${greeting(payload.firstName)}</p><p>Confirm that you would like to receive Salesforce Insights.</p>${button(url, "Confirm subscription")}<p style="color:#62676F;font-size:13px;">This link expires in 24 hours. If you did not request this, you can ignore the message.</p>`,
      ),
    };
  }

  if (payload.kind === "subscriber_welcome") {
    const from = process.env.NEWSLETTER_FROM_EMAIL?.trim();
    if (!from) return null;
    const unsubscribeUrl = absoluteUrl(
      `/api/subscribe/unsubscribe?token=${encodeURIComponent(payload.unsubscribeToken)}`,
    );
    const pageUrl = absoluteUrl(
      `/subscribe/unsubscribe?token=${encodeURIComponent(payload.unsubscribeToken)}`,
    );
    return {
      from,
      to: payload.to,
      subject: "You're subscribed to Salesforce Insights",
      headers: {
        "List-Unsubscribe": `<${unsubscribeUrl}>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      },
      text: `${payload.firstName ? `Hello ${payload.firstName},` : "Hello,"}\n\nYou are subscribed to Salesforce Insights.\n\nUnsubscribe: ${pageUrl}`,
      html: shell(
        "You're subscribed",
        `<p>${greeting(payload.firstName)}</p><p>Thank you for joining Salesforce Insights. New articles are sent after they are reviewed.</p><p style="font-size:13px;"><a href="${escapeHtml(pageUrl)}" style="color:#165B60;">Unsubscribe</a></p>`,
      ),
    };
  }

  if (payload.kind === "consulting_inquiry_notification") {
    const from = process.env.CONTACT_FROM_EMAIL?.trim();
    const to = process.env.CONTACT_TO_EMAIL?.trim();
    if (!from || !to) return null;
    const rows = [
      ["Name", payload.name],
      ["Email", payload.email],
      ["Company", payload.company || "Not provided"],
      ["Service", payload.service],
      ["Budget", payload.budget || "Not provided"],
    ];
    return {
      from,
      to,
      replyTo: payload.email,
      subject: `New consulting inquiry from ${payload.name}`,
      text: `${rows.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\n${payload.description}`,
      html: shell(
        "New consulting inquiry",
        `${rows
          .map(
            ([label, value]) =>
              `<p style="margin:0 0 8px;"><strong>${escapeHtml(label)}</strong><br />${escapeHtml(value)}</p>`,
          )
          .join("")}<p style="white-space:pre-wrap;">${escapeHtml(payload.description)}</p>`,
      ),
    };
  }

  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!from) return null;
  return {
    from,
    to: payload.to,
    subject: "Your Salesforce inquiry has been received",
    text: `${payload.name ? `Hello ${payload.name},` : "Hello,"}\n\nYour inquiry about ${payload.service} has been received. This note confirms it was stored. A reply will follow separately.\n\nPlease do not send passwords, credentials, or confidential Salesforce customer data.`,
    html: shell(
      "Inquiry received",
      `<p>${greeting(payload.name)}</p><p>Your inquiry about ${escapeHtml(payload.service)} has been received and stored. A reply will follow separately.</p><p style="color:#62676F;font-size:13px;">Please do not send passwords, credentials, or confidential Salesforce customer data.</p>`,
    ),
  };
}
