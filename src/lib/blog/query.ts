export const PAGE_SIZE = 6;

export function sanitizeSearch(value: string | undefined) {
  return (value ?? "").replace(/[^A-Za-z0-9 -]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
}

export function pageNumber(value: string | undefined) {
  const page = Number(value);
  if (!Number.isInteger(page) || page < 1 || page > 1000) return 1;
  return page;
}

export function categorySlug(value: string | undefined) {
  const slug = (value ?? "").trim().toLowerCase();
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? slug : "";
}

export function headingSlug(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
  return slug || "section";
}
