import { connection } from "next/server";
import { listFeedArticles } from "@/lib/repositories/blog";
import { absoluteUrl, siteUrl } from "@/lib/site-url";

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export async function GET() {
  await connection();
  const articles = await listFeedArticles();
  const items = articles
    .map((article) => {
      if (!article.published_at) return "";
      const link = absoluteUrl(`/blog/${article.slug}`);
      return `<item><title>${escapeXml(article.title)}</title><link>${link}</link><guid>${link}</guid><pubDate>${new Date(article.published_at).toUTCString()}</pubDate><description>${escapeXml(article.excerpt)}</description></item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Salesforce Insights</title><link>${siteUrl()}/blog</link><description>Practical Salesforce tutorials and technical perspectives.</description>${items}</channel></rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
