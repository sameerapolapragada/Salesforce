import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { BlogArticle, BlogCategory } from "@/lib/repositories/blog";

/** The day these articles were added to the public site. */
const PUBLISHED_AT = "2026-12-17T08:22:00.000Z";

function reviewedAt(value: unknown) {
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return `${value}T12:00:00.000Z`;
  }
  return PUBLISHED_AT;
}

const CATEGORIES: BlogCategory[] = [
  { name: "Salesforce Administration", slug: "salesforce-administration", description: null },
  { name: "Flow & Automation", slug: "flow-automation", description: null },
  { name: "Security & Access", slug: "security-access", description: null },
  { name: "Reports & Analytics", slug: "reports-analytics", description: null },
  { name: "Implementation", slug: "implementation", description: null },
  { name: "Integration & Data", slug: "integration-data", description: null },
  { name: "CPQ", slug: "cpq", description: null },
  { name: "Agentforce & AI", slug: "agentforce-ai", description: null },
];

function unquote(value: string) {
  const trimmed = value.trim();
  if (trimmed.startsWith('"') && trimmed.endsWith('"')) return trimmed.slice(1, -1);
  return trimmed;
}

function parseFrontmatter(frontmatter: string) {
  const data: Record<string, unknown> = {};
  const lines = frontmatter.split("\n");
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }
    const match = line.match(/^([a-z_]+):\s*(.*)$/);
    if (!match) {
      index += 1;
      continue;
    }
    const key = match[1];
    const raw = match[2];
    if (raw.trim()) {
      if (raw.trim() === "true" || raw.trim() === "false") data[key] = raw.trim() === "true";
      else if (/^\d+$/.test(raw.trim())) data[key] = Number(raw.trim());
      else data[key] = unquote(raw);
      index += 1;
      continue;
    }

    const items: unknown[] = [];
    index += 1;
    while (index < lines.length && lines[index].startsWith("  - ")) {
      const first = lines[index].slice(4);
      if (first.includes(":")) break;
      items.push(unquote(first));
      index += 1;
    }
    data[key] = items;
  }

  return data;
}

function categoryFor(name: string) {
  return CATEGORIES.find((category) => category.name === name) ?? null;
}

function readArticles(): BlogArticle[] {
  const directory = path.join(process.cwd(), "content", "blog");
  const files = readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .sort();

  return files.map((file) => {
    const raw = readFileSync(path.join(directory, file), "utf8");
    const parts = raw.split("---");
    const data = parseFrontmatter(parts[1] ?? "");
    const content = parts.slice(2).join("---").replace(/^\n/, "").trim();
    const slug = String(data.slug ?? file.replace(/\.md$/, ""));
    const category = categoryFor(String(data.category ?? ""));
    return {
      id: slug,
      title: String(data.title ?? slug),
      slug,
      excerpt: String(data.excerpt ?? ""),
      cover_image_url: typeof data.cover_image_url === "string" ? data.cover_image_url : null,
      cover_image_alt: typeof data.cover_image_alt === "string" ? data.cover_image_alt : null,
      published_at: PUBLISHED_AT,
      reading_time_minutes: typeof data.reading_time_minutes === "number" ? data.reading_time_minutes : 4,
      tags: Array.isArray(data.tags) ? data.tags.filter((tag): tag is string => typeof tag === "string") : [],
      is_featured: data.is_featured === true,
      category,
      content,
      author_name: String(data.author_name ?? "Sameera Polapragada"),
      seo_title: typeof data.seo_title === "string" ? data.seo_title : null,
      seo_description: typeof data.seo_description === "string" ? data.seo_description : null,
      updated_at: reviewedAt(data.last_reviewed),
      related_service_id: typeof data.related_service_id === "string" ? data.related_service_id : null,
    };
  });
}

let cached: BlogArticle[] | null = null;

export function loadLocalArticles() {
  if (process.env.NODE_ENV === "production" && cached) return cached;
  const articles = readArticles().sort((left, right) => {
    if (left.is_featured !== right.is_featured) return left.is_featured ? -1 : 1;
    return left.title.localeCompare(right.title);
  });
  cached = articles;
  return articles;
}

export function localCategories() {
  const used = new Set(loadLocalArticles().map((article) => article.category?.slug).filter(Boolean));
  return CATEGORIES.filter((category) => used.has(category.slug));
}
