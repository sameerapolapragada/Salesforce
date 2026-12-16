import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { listFeedArticles } from "@/lib/repositories/blog";
import { absoluteUrl } from "@/lib/site-url";

const staticPaths = ["/", "/about", "/projects", "/services", "/blog", "/contact", "/privacy"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const articles = await listFeedArticles();

  return [
    ...staticPaths.map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
    ...articles.map((article) => ({
      url: absoluteUrl(`/blog/${article.slug}`),
      lastModified: article.updated_at,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
