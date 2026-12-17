import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, "content", "blog");
const EXPECTED_COUNT = 15;

const CATEGORIES = [
  "Salesforce Administration",
  "Flow & Automation",
  "Security & Access",
  "Reports & Analytics",
  "Implementation",
  "Integration & Data",
  "CPQ",
  "Agentforce & AI",
] as const;

const SERVICES = [
  "reports-dashboards",
  "salesforce-administration",
  "flow-automation",
  "security-access-review",
  "general-inquiry",
] as const;

type Source = { title: string; organization: string; date: string; url: string };

export type Article = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  tags: string[];
  author_name: string;
  seo_title: string;
  seo_description: string;
  primary_keyword: string;
  secondary_keywords: string[];
  long_tail_keywords: string[];
  search_intent: string;
  reading_time_minutes: number;
  cover_image_url: string;
  cover_image_alt: string;
  related_service_id: string;
  related_articles: string[];
  is_featured: boolean;
  status: string;
  sources: Source[];
  content: string;
  wordCount: number;
  file: string;
};

const UNRESOLVED: Record<string, string> = {
  "salesforce-spring-27-release-readiness-checklist":
    "No Spring '27 feature list is invented. Milestone dates come from the December 14, 2026 admin countdown, which returned 403 to this client and was not re-read.",
  "salesforce-chatgptforce-openai-crm-integration":
    "Available-now and coming-soon items follow the December 2, 2026 press release. The release says unreleased features may be mentioned.",
  "salesforce-geminiforce-google-gemini-integration":
    "Salesforce in Gemini is described as beta in the December 9, 2026 story. No pricing or performance numbers are stated.",
  "salesforce-to-salesforce-retirement-migration-guide":
    "Retirement follows the Help articles. The cutover is the instance's Spring '27 upgrade, not one global clock time.",
  "salesforce-flow-test-mode-testing-best-practices":
    "Flow Test Mode is beta and limited to the Flow types Salesforce names. The admin post returned 403 and was not re-read. Passing tests are not org-wide regression proof.",
  "salesforce-flow-security-user-context-system-context":
    "User-context enforcement is limited to the Flow types and API version in Help. Not every Flow type uses the same permissions.",
  "salesforce-cpq-vs-revenue-cloud-2027":
    "End of sale is not end of life, and no license price is stated. Salesforce does not describe a forced migration in the July 10, 2026 article.",
  "salesforce-agentforce-multi-agent-architecture":
    "General availability is from the Winter '27 developer guide, which returned 403 and was not re-read. A supervisor-style handoff is labeled as a design, not a feature name.",
  "salesforce-guardian-mcp-security-ai-agents":
    "Help labels the MCP Servers metric beta. A Low score is not a security guarantee. Runtime blocking of a changed tool is not claimed.",
  "aiforce-headless-salesforce-crm-architecture":
    "December 2026 dates are expectations in the announcement. Lightning is not described as discontinued.",
  "salesforce-data-360-snowflake-zero-copy-integration":
    "Zero copy is not zero cost. File federation on Government Cloud is still marked TBD in the connector notes.",
  "salesforce-web-console-vs-developer-console":
    "No Developer Console retirement date is stated. Web Console is not available on Government Cloud in the sources used. The FAQ returned 403 and was not re-read.",
  "salesforce-ai-generated-code-governance":
    "The checklist is a recommendation. It is not a NIST, SOX, or other compliance certification. Confirm the Apex user-mode default on the Trailhead unit before relying on the API version.",
  "salesforce-agentforce-marketing-cloud-conversational-email":
    "Generally available wording is Salesforce's, for Marketing Cloud Next. Account Engagement is a different product. No conversion rate is claimed.",
  "salesforce-data-360-rag-evaluation-ai-accuracy":
    "Metric names come from the Winter '27 developer guide, which returned 403 and was not re-read. No evaluation was run for this article.",
};

function loadEnvFile(file: string) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const index = trimmed.indexOf("=");
    if (index < 1) continue;
    const key = trimmed.slice(0, index).trim();
    let value = trimmed.slice(index + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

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
    if (!match) throw new Error(`Cannot parse frontmatter line: ${line}`);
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
      const nested = first.match(/^([a-z_]+):\s*(.*)$/);
      if (!nested) {
        items.push(unquote(first));
        index += 1;
        continue;
      }
      const object: Record<string, string> = { [nested[1]]: unquote(nested[2]) };
      index += 1;
      while (index < lines.length && lines[index].startsWith("    ")) {
        const field = lines[index].trim().match(/^([a-z_]+):\s*(.*)$/);
        if (!field) throw new Error(`Cannot parse source field: ${lines[index]}`);
        object[field[1]] = unquote(field[2]);
        index += 1;
      }
      items.push(object);
    }
    data[key] = items;
  }

  return data;
}

export function countWords(markdown: string) {
  return markdown.match(/[A-Za-z0-9']+/g)?.length ?? 0;
}

function asStringArray(value: unknown, label: string) {
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
    throw new Error(`${label} must be a list of strings`);
  }
  return value as string[];
}

export function loadArticles(): Article[] {
  const files = readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".md"))
    .sort();
  return files.map((file) => {
    const full = path.join(CONTENT_DIR, file);
    const raw = readFileSync(full, "utf8");
    const parts = raw.split("---");
    if (parts.length < 3 || parts[0].trim() !== "") throw new Error(`${file} is missing frontmatter`);
    const data = parseFrontmatter(parts[1]);
    const content = parts.slice(2).join("---").replace(/^\n/, "");
    const body = content.split("## References")[0];
    const sources = data.sources;
    if (!Array.isArray(sources)) throw new Error(`${file} is missing sources`);
    return {
      title: String(data.title ?? ""),
      slug: String(data.slug ?? ""),
      excerpt: String(data.excerpt ?? ""),
      category: String(data.category ?? ""),
      tags: asStringArray(data.tags, `${file} tags`),
      author_name: String(data.author_name ?? ""),
      seo_title: String(data.seo_title ?? ""),
      seo_description: String(data.seo_description ?? ""),
      primary_keyword: String(data.primary_keyword ?? ""),
      secondary_keywords: asStringArray(data.secondary_keywords, `${file} secondary_keywords`),
      long_tail_keywords: asStringArray(data.long_tail_keywords, `${file} long_tail_keywords`),
      search_intent: String(data.search_intent ?? ""),
      reading_time_minutes: Number(data.reading_time_minutes ?? 0),
      cover_image_url: String(data.cover_image_url ?? ""),
      cover_image_alt: String(data.cover_image_alt ?? ""),
      related_service_id: String(data.related_service_id ?? ""),
      related_articles: asStringArray(data.related_articles, `${file} related_articles`),
      is_featured: Boolean(data.is_featured),
      status: String(data.status ?? ""),
      sources: sources as Source[],
      content,
      wordCount: countWords(body),
      file,
    };
  });
}

export function validateArticles(articles: Article[]) {
  const errors: string[] = [];
  if (articles.length !== EXPECTED_COUNT) {
    errors.push(`Expected ${EXPECTED_COUNT} articles, found ${articles.length}`);
  }
  const slugs = new Set<string>();
  const titles = new Set<string>();
  const keywords = new Set<string>();

  for (const article of articles) {
    const label = article.file || article.slug;
    if (!article.title || titles.has(article.title)) errors.push(`${label} title is missing or duplicated`);
    titles.add(article.title);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug) || slugs.has(article.slug)) {
      errors.push(`${label} slug is missing, invalid, or duplicated`);
    }
    slugs.add(article.slug);
    if (article.file !== `${article.slug}.md`) errors.push(`${label} filename does not match slug`);
    if (article.wordCount < 700 || article.wordCount > 850) {
      errors.push(`${article.slug} has ${article.wordCount} substantive words`);
    }
    const excerptWords = countWords(article.excerpt);
    if (excerptWords < 35 || excerptWords > 50) {
      errors.push(`${article.slug} excerpt has ${excerptWords} words`);
    }
    if (article.seo_title.length < 50 || article.seo_title.length > 60) {
      errors.push(`${article.slug} SEO title has ${article.seo_title.length} characters`);
    }
    if (article.seo_description.length < 140 || article.seo_description.length > 160) {
      errors.push(`${article.slug} SEO description has ${article.seo_description.length} characters`);
    }
    if (!CATEGORIES.includes(article.category as (typeof CATEGORIES)[number])) {
      errors.push(`${article.slug} category is not an approved category`);
    }
    if (!SERVICES.includes(article.related_service_id as (typeof SERVICES)[number])) {
      errors.push(`${article.slug} service is not an approved service`);
    }
    if (article.author_name !== "Sameera Polapragada") errors.push(`${article.slug} author is unexpected`);
    if (article.status !== "draft") errors.push(`${article.slug} status must stay draft until publication is approved`);
    if (article.tags.length < 5 || article.tags.length > 8) errors.push(`${article.slug} needs 5 to 8 tags`);
    if (article.secondary_keywords.length < 5 || article.secondary_keywords.length > 8) {
      errors.push(`${article.slug} needs 5 to 8 secondary keywords`);
    }
    if (article.long_tail_keywords.length < 3 || article.long_tail_keywords.length > 5) {
      errors.push(`${article.slug} needs 3 to 5 long-tail keywords`);
    }
    if (keywords.has(article.primary_keyword.toLowerCase())) {
      errors.push(`${article.slug} primary keyword is duplicated`);
    }
    keywords.add(article.primary_keyword.toLowerCase());
    const reading = Math.max(1, Math.ceil(article.wordCount / 200));
    if (article.reading_time_minutes !== reading) {
      errors.push(`${article.slug} reading time is ${article.reading_time_minutes}, expected ${reading}`);
    }
    if (!article.cover_image_url.startsWith(`/images/blog/${article.slug}.`)) {
      errors.push(`${article.slug} cover path does not match its slug`);
    }
    if (!existsSync(path.join(ROOT, "public", article.cover_image_url))) {
      errors.push(`${article.slug} cover file is missing`);
    }
    if (!article.cover_image_alt || article.cover_image_alt.length < 20) {
      errors.push(`${article.slug} cover alternative text is missing`);
    }
    if (article.sources.length < 3 || article.sources.length > 6) {
      errors.push(`${article.slug} needs 3 to 6 sources`);
    }
    for (const source of article.sources) {
      if (!source.title || !source.organization || !source.url?.startsWith("https://")) {
        errors.push(`${article.slug} has an incomplete source`);
      }
      if (/todo|placeholder|example\.com/i.test(`${source.title} ${source.url}`)) {
        errors.push(`${article.slug} has a placeholder source`);
      }
    }
    if (article.related_articles.length < 2 || article.related_articles.length > 4) {
      errors.push(`${article.slug} needs 2 to 4 related articles`);
    }
    const links = article.content.match(/\]\(\/blog\/([a-z0-9-]+)\)/g) ?? [];
    if (links.length < 2) errors.push(`${article.slug} needs at least two internal article links`);
  }

  const known = new Set(articles.map((article) => article.slug));
  for (const article of articles) {
    for (const related of article.related_articles) {
      if (!known.has(related)) errors.push(`${article.slug} related article ${related} does not exist`);
    }
    for (const match of article.content.matchAll(/\]\(\/blog\/([a-z0-9-]+)\)/g)) {
      if (!known.has(match[1])) errors.push(`${article.slug} links to unknown article ${match[1]}`);
    }
  }

  const featured = articles.filter((article) => article.is_featured).map((article) => article.slug);
  if (featured.length !== 1 || featured[0] !== "salesforce-spring-27-release-readiness-checklist") {
    errors.push("Only the Spring '27 article should be featured");
  }

  return errors;
}

function siteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return (configured || "https://example.com").replace(/\/$/, "");
}

function canonicalUrl(slug: string) {
  return new URL(`/blog/${slug}`, `${siteUrl()}/`).toString();
}

function databaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SECRET_KEY?.trim();
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

function sourceStatus(article: Article) {
  const blocked = article.sources.some((source) =>
    /admin\.salesforce\.com|developer\.salesforce\.com/.test(source.url),
  );
  return blocked
    ? "Help and news URLs were checked; admin or developer docs returned 403 and were not re-read"
    : "Cited public URLs were reachable in this review";
}

function csvCell(value: string | number) {
  const text = String(value).replaceAll('"', '""');
  return `"${text}"`;
}

export function writeReports(articles: Article[]) {
  const generatedAt = new Date().toISOString();
  const manifest = {
    generatedAt,
    siteUrl: siteUrl(),
    status: "draft",
    note: "Supabase is the published source of truth after an approved import. These files are the editable source.",
    articles: articles.map((article) => ({
      title: article.title,
      slug: article.slug,
      wordCount: article.wordCount,
      primaryKeyword: article.primary_keyword,
      secondaryKeywords: article.secondary_keywords,
      longTailKeywords: article.long_tail_keywords,
      searchIntent: article.search_intent,
      seoTitle: article.seo_title,
      seoDescription: article.seo_description,
      category: article.category,
      tags: article.tags,
      readingTimeMinutes: article.reading_time_minutes,
      relatedServiceId: article.related_service_id,
      relatedArticles: article.related_articles,
      coverImageUrl: article.cover_image_url,
      sources: article.sources,
      sourceVerification: sourceStatus(article),
      unresolved: UNRESOLVED[article.slug] ?? "None recorded",
      publicationReadiness: "Draft. Waiting for explicit publication approval.",
    })),
  };
  writeFileSync(path.join(ROOT, "content", "blog-manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

  const header = [
    "title",
    "slug",
    "word_count",
    "primary_keyword",
    "seo_title",
    "seo_description",
    "category",
    "source_verification",
    "internal_links",
    "image",
    "publication_readiness",
    "unresolved",
  ];
  const rows = articles.map((article) =>
    [
      article.title,
      article.slug,
      article.wordCount,
      article.primary_keyword,
      article.seo_title,
      article.seo_description,
      article.category,
      sourceStatus(article),
      "Valid among the 15 drafts. Public pages 404 until each target is published.",
      existsSync(path.join(ROOT, "public", article.cover_image_url)) ? "present" : "missing",
      "Draft",
      UNRESOLVED[article.slug] ?? "",
    ]
      .map(csvCell)
      .join(","),
  );
  writeFileSync(path.join(ROOT, "content", "blog-seo-summary.csv"), `${header.join(",")}\n${rows.join("\n")}\n`);

  const lines = [
    "# Salesforce Insights content audit",
    "",
    `Generated: ${generatedAt}`,
    "",
    "All 15 articles are drafts. Nothing in this audit publishes them, emails subscribers, or deploys the site.",
    "",
    "## Counts",
    "",
    ...articles.map(
      (article) =>
        `- ${article.title}: ${article.wordCount} substantive words, ${article.reading_time_minutes} min, ${article.category}`,
    ),
    "",
    "## Publication readiness",
    "",
    "Ready for editorial review as drafts. Not ready for production publication until you approve it.",
    "",
    "The newsletter and consulting blocks are rendered by the existing article template. They are not duplicated in the Markdown, so the public page does not show two subscription forms.",
    "",
    "Canonical URLs use NEXT_PUBLIC_SITE_URL when it is set. It is empty in the local environment, so dry-run canonicals use https://example.com. Set the production site URL before publishing.",
    "",
    "The database trigger recalculates reading time from the full Markdown body, including references. The stored minute can differ from the substantive-word estimate by one minute.",
    "",
    "Internal links point at the other drafts. They will not resolve for public readers until those articles are published.",
    "",
    "Admin and developer documentation hosts returned HTTP 403 to the review client. Claims that depend on those pages are marked below and should be re-read in a browser before production publication. Help, Trailhead, Snowflake, and the Salesforce news and product pages that returned HTTP 200 were accepted as reachable.",
    "",
    "## Suggested publication order",
    "",
    "1. Salesforce Spring '27 readiness checklist, featured after it is published.",
    "2. Salesforce-to-Salesforce retirement.",
    "3. Flow Test Mode, Flow security, and Web Console.",
    "4. CPQ compared with Revenue Cloud, then Data 360 and Snowflake.",
    "5. AI code governance and MCP security.",
    "6. Agentforce architecture, RAG evaluation, ChatGPTforce, Geminiforce, headless Salesforce, and conversational email.",
    "",
    "## Unresolved technical claims",
    "",
    ...articles.map((article) => `- **${article.slug}.** ${UNRESOLVED[article.slug] ?? "None recorded."}`),
    "",
    "## Import",
    "",
    "Import is idempotent by slug, writes status draft, and skips a row whose content was edited in the database unless `--overwrite` is passed. It never updates slugs that are not in `content/blog`. `blog:publish` refuses to run without `--confirm-publish` and was not run.",
    "",
  ];
  writeFileSync(path.join(ROOT, "content", "blog-content-audit.md"), lines.join("\n"));
}

function rowFromArticle(article: Article, categoryId: string) {
  return {
    category_id: categoryId,
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt,
    content: article.content.trim(),
    cover_image_url: article.cover_image_url,
    cover_image_alt: article.cover_image_alt,
    author_name: article.author_name,
    tags: article.tags,
    seo_title: article.seo_title,
    seo_description: article.seo_description,
    canonical_url: canonicalUrl(article.slug),
    reading_time_minutes: article.reading_time_minutes,
    related_service_id: article.related_service_id,
    is_featured: article.is_featured,
    status: "draft" as const,
    published_at: null,
  };
}

async function categoryMap(client: SupabaseClient) {
  const { data, error } = await client.from("blog_categories").select("id,name");
  if (error) throw new Error(error.message);
  const map = new Map<string, string>();
  for (const row of data ?? []) map.set(row.name, row.id);
  return map;
}

async function importArticles(articles: Article[], options: { dryRun: boolean; overwrite: boolean; slug?: string }) {
  const selected = options.slug ? articles.filter((article) => article.slug === options.slug) : articles;
  if (options.slug && selected.length === 0) throw new Error(`No article matches ${options.slug}`);
  const client = databaseClient();
  if (!client) {
    console.log("The database is not configured. No rows were written.");
    for (const article of selected) {
      console.log(`${options.dryRun ? "dry-run" : "not written"} ${article.slug}`);
    }
    return options.dryRun ? 0 : 1;
  }

  const categories = await categoryMap(client);
  const slugs = selected.map((article) => article.slug);
  const { data: existing, error } = await client.from("blog_posts").select("slug,content").in("slug", slugs);
  if (error) throw new Error(error.message);
  const current = new Map((existing ?? []).map((row) => [row.slug, (row.content ?? "").trim()]));

  for (const article of selected) {
    const categoryId = categories.get(article.category);
    if (!categoryId) throw new Error(`Category not found: ${article.category}`);
    const row = rowFromArticle(article, categoryId);
    const previous = current.get(article.slug);
    if (previous === undefined) {
      console.log(`${options.dryRun ? "would insert" : "insert"} ${article.slug}`);
      if (!options.dryRun) {
        const { error: insertError } = await client.from("blog_posts").insert(row);
        if (insertError) throw new Error(`${article.slug}: ${insertError.message}`);
      }
      continue;
    }
    if (previous === row.content && !options.overwrite) {
      console.log(`unchanged ${article.slug}`);
      continue;
    }
    if (!options.overwrite) {
      console.log(`skipped existing ${article.slug}`);
      continue;
    }
    console.log(`${options.dryRun ? "would update" : "update"} ${article.slug}`);
    if (!options.dryRun) {
      const { error: updateError } = await client
        .from("blog_posts")
        .update(row)
        .eq("slug", article.slug);
      if (updateError) throw new Error(`${article.slug}: ${updateError.message}`);
    }
  }
  return 0;
}

async function publishArticles(articles: Article[], slug: string | undefined) {
  if (!process.argv.includes("--confirm-publish")) {
    console.error("Refusing to publish without --confirm-publish.");
    return 1;
  }
  const client = databaseClient();
  if (!client) {
    console.error("The database is not configured. Nothing was published.");
    return 1;
  }
  const selected = slug ? articles.filter((article) => article.slug === slug) : articles;
  if (selected.length === 0) throw new Error("No matching draft to publish.");
  const publishedAt = new Date().toISOString();
  for (const article of selected) {
    const { error } = await client
      .from("blog_posts")
      .update({ status: "published", published_at: publishedAt })
      .eq("slug", article.slug);
    if (error) throw new Error(`${article.slug}: ${error.message}`);
    console.log(`published ${article.slug}`);
  }
  return 0;
}

function flag(name: string) {
  return process.argv.includes(name);
}

function option(name: string) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

async function main() {
  loadEnvFile(path.join(ROOT, ".env.local"));
  loadEnvFile(path.join(ROOT, ".env"));
  const articles = loadArticles();
  const errors = validateArticles(articles);
  const validateOnly = flag("--validate") || (!flag("--dry-run") && !flag("--import") && !flag("--publish"));
  if (errors.length) {
    for (const error of errors) console.error(error);
    process.exitCode = 1;
    return;
  }
  console.log(`Validated ${articles.length} draft articles.`);
  if (flag("--write-reports")) {
    writeReports(articles);
    console.log("Wrote content audit, manifest, and SEO summary.");
  }
  if (validateOnly && !flag("--dry-run") && !flag("--import") && !flag("--publish")) return;
  if (flag("--publish")) {
    process.exitCode = await publishArticles(articles, option("--slug"));
    return;
  }
  process.exitCode = await importArticles(articles, {
    dryRun: flag("--dry-run") || !flag("--import"),
    overwrite: flag("--overwrite"),
    slug: option("--slug"),
  });
}

const entry = process.argv[1] ? pathToFileURL(process.argv[1]).href : "";
if (import.meta.url === entry) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : "Blog import failed");
    process.exitCode = 1;
  });
}
