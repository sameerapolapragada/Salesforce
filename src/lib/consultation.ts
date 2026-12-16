import { siteConfig } from "@/data/site";
import { isExternalUrl } from "@/lib/cn";

export function getConsultationLink() {
  const configured = siteConfig.bookingUrl.trim();
  const useConfiguredLink = configured.length > 0 && !siteConfig.placeholders.booking;

  if (!useConfiguredLink) {
    return { href: "/contact", external: false };
  }

  return {
    href: configured,
    external: isExternalUrl(configured),
  };
}
