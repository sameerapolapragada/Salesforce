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

export function isGoogleBookingUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "calendar.app.google" && url.pathname.length > 1;
  } catch {
    return false;
  }
}

export function getSchedulingUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_GOOGLE_BOOKING_URL?.trim() ?? "";
  if (isGoogleBookingUrl(fromEnv)) return fromEnv;

  if (!siteConfig.placeholders.booking && isGoogleBookingUrl(siteConfig.bookingUrl)) {
    return siteConfig.bookingUrl;
  }

  return null;
}
