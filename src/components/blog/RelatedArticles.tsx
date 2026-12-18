import Link from "next/link";
import { ArticleCover } from "@/components/blog/ArticleCover";
import { publicCoverSrc } from "@/lib/blog/cover";
import type { BlogCard } from "@/lib/repositories/blog";

export function RelatedArticles({ articles }: { articles: BlogCard[] }) {
  if (articles.length === 0) return null;

  return (
    <section aria-labelledby="related-articles">
      <h2 id="related-articles" className="font-serif text-3xl text-ink">
        Related articles
      </h2>
      <ul className="mt-6 grid gap-6 md:grid-cols-3">
        {articles.map((article) => {
          const cover = publicCoverSrc(article.cover_image_url);
          return (
            <li key={article.id} className="flex h-full flex-col border border-line bg-card">
              {cover ? (
                <ArticleCover src={cover} alt={article.cover_image_alt || ""} sizes="(min-width: 768px) 33vw, 100vw" />
              ) : (
                <div className="aspect-[16/9] border border-line bg-canvas-muted" aria-hidden="true" />
              )}
              <div className="p-5">
                {article.category ? (
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">{article.category.name}</p>
                ) : null}
                <h3 className="mt-3 font-serif text-xl text-ink">
                  <Link href={`/blog/${article.slug}`} className="hover:text-accent">
                    {article.title}
                  </Link>
                </h3>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
