import { loadLocalArticles, localCategories } from "@/lib/blog/local-posts";
import { categorySlug, PAGE_SIZE, sanitizeSearch } from "@/lib/blog/query";
import { createPublicClient } from "@/lib/supabase/public";

const cardColumns =
  "id, title, slug, excerpt, cover_image_url, cover_image_alt, published_at, reading_time_minutes, tags, is_featured, category:blog_categories(name, slug)";

export type BlogCategory = {
  name: string;
  slug: string;
  description: string | null;
};

export type BlogCard = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover_image_url: string | null;
  cover_image_alt: string | null;
  published_at: string;
  reading_time_minutes: number | null;
  tags: string[];
  is_featured: boolean;
  category: BlogCategory | null;
};

export type BlogArticle = BlogCard & {
  content: string;
  author_name: string;
  seo_title: string | null;
  seo_description: string | null;
  updated_at: string;
  related_service_id: string | null;
};

function publishedFilter<T extends { eq: (column: string, value: string) => T; lte: (column: string, value: string) => T }>(
  query: T,
) {
  return query.eq("status", "published").lte("published_at", new Date().toISOString());
}

function asCategory(value: unknown): BlogCategory | null {
  const category = Array.isArray(value) ? value[0] : value;
  if (!category || typeof category !== "object") return null;
  const record = category as { name?: string; slug?: string; description?: string | null };
  if (!record.name || !record.slug) return null;
  return { name: record.name, slug: record.slug, description: record.description ?? null };
}

function asCard(value: unknown): BlogCard | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  if (typeof row.slug !== "string" || typeof row.title !== "string" || typeof row.published_at !== "string") {
    return null;
  }
  return {
    id: String(row.id),
    title: row.title,
    slug: row.slug,
    excerpt: typeof row.excerpt === "string" ? row.excerpt : "",
    cover_image_url: typeof row.cover_image_url === "string" ? row.cover_image_url : null,
    cover_image_alt: typeof row.cover_image_alt === "string" ? row.cover_image_alt : null,
    published_at: row.published_at,
    reading_time_minutes: typeof row.reading_time_minutes === "number" ? row.reading_time_minutes : null,
    tags: Array.isArray(row.tags) ? row.tags.filter((tag): tag is string => typeof tag === "string") : [],
    is_featured: row.is_featured === true,
    category: asCategory(row.category),
  };
}

export async function listCategories() {
  const supabase = createPublicClient();
  if (!supabase) return localCategories();

  const { data, error } = await supabase
    .from("blog_categories")
    .select("name, slug, description")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error || !data) return [];
  return data;
}

export async function getFeaturedArticle() {
  const supabase = createPublicClient();
  if (!supabase) return loadLocalArticles().find((article) => article.is_featured) ?? null;

  const { data, error } = await publishedFilter(
    supabase.from("blog_posts").select(cardColumns).eq("is_featured", true),
  )
    .order("published_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) return null;
  return asCard(data);
}

export async function listArticles(options: { search?: string; category?: string; page?: number }) {
  const supabase = createPublicClient();
  const page = options.page && options.page > 0 ? options.page : 1;
  const search = sanitizeSearch(options.search);
  const category = categorySlug(options.category);
  if (!supabase) return listLocalArticles({ search, category, page });

  let categoryId = "";
  if (category) {
    const match = await supabase.from("blog_categories").select("id").eq("slug", category).maybeSingle();
    categoryId = match.data?.id ?? "00000000-0000-0000-0000-000000000000";
  }

  let query = publishedFilter(
    supabase.from("blog_posts").select(cardColumns, { count: "exact" }),
  ).order("published_at", { ascending: false });

  if (category) query = query.eq("category_id", categoryId);
  if (search) {
    const pattern = `%${search.replaceAll(" ", "%")}%`;
    query = query.or(`title.ilike.${pattern},excerpt.ilike.${pattern}`);
  }

  const from = (page - 1) * PAGE_SIZE;
  const { data, error, count } = await query.range(from, from + PAGE_SIZE - 1);
  if (error || !data) return { articles: [] as BlogCard[], total: 0, page, search, category };

  return {
    articles: data.map(asCard).filter((article): article is BlogCard => article !== null),
    total: count ?? 0,
    page,
    search,
    category,
  };
}

export async function getPublishedArticle(slug: string) {
  const supabase = createPublicClient();
  if (!categorySlug(slug)) return null;
  if (!supabase) return loadLocalArticles().find((article) => article.slug === slug) ?? null;

  const { data, error } = await publishedFilter(
    supabase
      .from("blog_posts")
      .select(
        `${cardColumns}, content, author_name, seo_title, seo_description, updated_at, related_service_id`,
      )
      .eq("slug", slug),
  ).maybeSingle();

  if (error || !data) return null;
  const card = asCard(data);
  if (!card) return null;
  const row = data as unknown as Record<string, unknown>;
  const article: BlogArticle = {
    ...card,
    content: typeof row.content === "string" ? row.content : "",
    author_name: typeof row.author_name === "string" ? row.author_name : "Sameera Polapragada",
    seo_title: typeof row.seo_title === "string" ? row.seo_title : null,
    seo_description: typeof row.seo_description === "string" ? row.seo_description : null,
    updated_at: typeof row.updated_at === "string" ? row.updated_at : card.published_at,
    related_service_id: typeof row.related_service_id === "string" ? row.related_service_id : null,
  };
  return article;
}

export async function listRelatedArticles(article: BlogArticle) {
  const supabase = createPublicClient();
  if (!supabase) return rankRelated(article, loadLocalArticles());

  const { data } = await publishedFilter(supabase.from("blog_posts").select(cardColumns))
    .neq("id", article.id)
    .order("published_at", { ascending: false })
    .limit(12);

  return rankRelated(article, (data ?? []).map(asCard).filter((item): item is BlogCard => item !== null));
}

function rankRelated(article: BlogArticle, cards: BlogCard[]) {
  const tags = new Set(article.tags.map((tag) => tag.toLowerCase()));
  return cards
    .filter((item) => item.id !== article.id)
    .map((item) => {
      const shared = item.tags.filter((tag) => tags.has(tag.toLowerCase())).length;
      const sameCategory = item.category?.slug && item.category.slug === article.category?.slug ? 1 : 0;
      return { item, score: shared * 2 + sameCategory };
    })
    .filter((item) => item.score > 0)
    .sort((left, right) => right.score - left.score)
    .slice(0, 3)
    .map((item) => item.item);
}

function listLocalArticles(options: { search: string; category: string; page: number }) {
  let articles = loadLocalArticles();
  if (!options.search && !options.category) {
    articles = articles.filter((article) => !article.is_featured);
  }
  if (options.category) {
    articles = articles.filter((article) => article.category?.slug === options.category);
  }
  if (options.search) {
    const words = options.search.toLowerCase().split(" ").filter(Boolean);
    articles = articles.filter((article) => {
      const haystack = `${article.title} ${article.excerpt}`.toLowerCase();
      return words.every((word) => haystack.includes(word));
    });
  }

  const from = (options.page - 1) * PAGE_SIZE;
  return {
    articles: articles.slice(from, from + PAGE_SIZE),
    total: articles.length,
    page: options.page,
    search: options.search,
    category: options.category,
  };
}

export async function listFeedArticles() {
  const supabase = createPublicClient();
  if (!supabase) {
    return loadLocalArticles().map((article) => ({
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt,
      published_at: article.published_at,
      updated_at: article.updated_at,
    }));
  }

  const { data, error } = await publishedFilter(
    supabase.from("blog_posts").select("title, slug, excerpt, published_at, updated_at"),
  )
    .order("published_at", { ascending: false })
    .limit(50);

  if (error || !data) return [];
  return data;
}
