import { siteConfig } from "@/data/site";
import { isExternalUrl } from "@/lib/cn";

export type ContactLink = {
  href: string;
  label: string;
  external: boolean;
};

function configured(href: string, isPlaceholder: boolean) {
  return href.trim().length > 0 && !isPlaceholder;
}

export function getBookingContactLink(): ContactLink | null {
  if (!configured(siteConfig.bookingUrl, siteConfig.placeholders.booking)) return null;

  return {
    href: siteConfig.bookingUrl,
    label: siteConfig.bookingLabel,
    external: isExternalUrl(siteConfig.bookingUrl),
  };
}

export function getGmailComposeUrl(email: string) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent("Salesforce Consulting Inquiry")}`;
}

export function getEmailContactLink(): ContactLink | null {
  if (!configured(siteConfig.email, siteConfig.placeholders.email)) return null;

  return {
    href: `mailto:${siteConfig.email}`,
    label: siteConfig.email,
    external: false,
  };
}

export function getLinkedInContactLink(): ContactLink | null {
  if (!configured(siteConfig.linkedInUrl, siteConfig.placeholders.linkedIn)) return null;

  return {
    href: siteConfig.linkedInUrl,
    label: siteConfig.linkedInLabel,
    external: isExternalUrl(siteConfig.linkedInUrl),
  };
}

export function privacyNoticeHref() {
  const href = siteConfig.privacyUrl.trim();
  return href.length > 0 ? href : null;
}
