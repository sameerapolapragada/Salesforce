import { siteConfig } from "@/data/site";
import { normalizeSiteUrl, productionSiteUrlError as policyError } from "@/lib/site-url-policy";

export { isPlaceholderSiteUrl, normalizeSiteUrl } from "@/lib/site-url-policy";

export function productionSiteUrlError() {
  return policyError(siteConfig.url);
}

export function siteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return normalizeSiteUrl(configured || siteConfig.url);
}

export function absoluteUrl(path: string) {
  const base = siteUrl();
  const suffix = (path.startsWith("/") ? path : `/${path}`).replace(/\/{2,}/g, "/");
  const url = new URL(suffix, `${base}/`);
  url.hash = "";
  if (url.pathname !== "/") url.pathname = url.pathname.replace(/\/$/, "");
  const href = url.pathname === "/" && !url.search ? base : url.toString();
  return href.replace(/([^:]\/)\/+/g, "$1");
}
