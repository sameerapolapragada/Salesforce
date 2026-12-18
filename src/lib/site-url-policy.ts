const PLACEHOLDER_HOSTS = new Set([
  "example.com",
  "www.example.com",
  "example.org",
  "www.example.org",
  "example.net",
  "www.example.net",
  "localhost",
  "127.0.0.1",
]);

export function normalizeSiteUrl(value: string) {
  const trimmed = value.trim();
  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return trimmed.replace(/\/$/, "");
  }
  const host = url.hostname.toLowerCase();
  url.protocol = url.protocol.toLowerCase();
  url.hostname = host.startsWith("www.") ? host.slice(4) : host;
  url.hash = "";
  url.pathname = url.pathname.replace(/\/{2,}/g, "/").replace(/\/$/, "") || "";
  url.pathname = url.pathname === "/" ? "" : url.pathname;
  return url.toString().replace(/\/$/, "");
}

export function isPlaceholderSiteUrl(value: string | null | undefined) {
  if (!value?.trim()) return true;
  try {
    const url = new URL(value.trim());
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    if (url.protocol !== "https:" && url.protocol !== "http:") return true;
    if (PLACEHOLDER_HOSTS.has(host) || PLACEHOLDER_HOSTS.has(url.hostname.toLowerCase())) return true;
    if (host.endsWith(".example") || host.endsWith(".localhost") || host.endsWith(".local")) return true;
    return false;
  } catch {
    return true;
  }
}

export function productionSiteUrlError(expectedOrigin?: string) {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) {
    return "NEXT_PUBLIC_SITE_URL is not set. Set it to the production https origin before deploying.";
  }
  let parsed: URL;
  try {
    parsed = new URL(configured);
  } catch {
    return "NEXT_PUBLIC_SITE_URL is not a valid URL.";
  }
  if (parsed.protocol !== "https:") {
    return "NEXT_PUBLIC_SITE_URL must use https.";
  }
  if (isPlaceholderSiteUrl(configured)) {
    return `NEXT_PUBLIC_SITE_URL (${normalizeSiteUrl(configured)}) is a placeholder. Set the real production origin before deploying.`;
  }
  if (parsed.hostname.toLowerCase().startsWith("www.")) {
    return "NEXT_PUBLIC_SITE_URL must use the non-www domain as the canonical origin.";
  }
  if (expectedOrigin && normalizeSiteUrl(configured) !== normalizeSiteUrl(expectedOrigin)) {
    return "NEXT_PUBLIC_SITE_URL does not match the centralized site configuration.";
  }
  return null;
}
