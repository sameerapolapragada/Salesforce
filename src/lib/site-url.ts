import { siteConfig } from "@/data/site";

export function siteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return (configured || siteConfig.url).replace(/\/$/, "");
}

export function absoluteUrl(path: string) {
  return new URL(path, `${siteUrl()}/`).toString();
}
