import { siteConfig } from "@/data/site";

export const inquiryFormHref = "/contact#inquiry";

export function isCalendlyUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (url.hostname === "calendly.com" || url.hostname.endsWith(".calendly.com"));
  } catch {
    return false;
  }
}

export function getSchedulingUrl() {
  const candidates = [
    process.env.CALENDLY_SCHEDULING_URL,
    process.env.NEXT_PUBLIC_CALENDLY_SCHEDULING_URL,
    siteConfig.placeholders.booking ? "" : siteConfig.bookingUrl,
  ];

  for (const candidate of candidates) {
    const url = candidate?.trim() ?? "";
    if (isCalendlyUrl(url)) return url;
  }

  return null;
}
