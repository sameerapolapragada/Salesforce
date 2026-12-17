import Link from "next/link";
import { publicCoverSrc } from "@/lib/blog/cover";
import { formatArticleDate, readingTimeLabel } from "@/lib/blog/format";
import type { BlogCard } from "@/lib/repositories/blog";

export function FeaturedArticle({ article }: { article: BlogCard }) {
  const remote = publicCoverSrc(article.cover_image_url);

  return (
    <article className="grid items-center gap-8 border border-line bg-card p-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:p-8">
      {remote ? (
        // eslint-disable-next-line @next/next/no-img-element -- Cover URLs come from the CMS and are not known at build time.
        <img
          src={remote}
          alt={article.cover_image_alt || ""}
          className="aspect-[16/10] w-full object-cover"
        />
      ) : (
        <div className="aspect-[16/10] bg-canvas-muted" aria-hidden="true" />
      )}
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
          {article.category?.name ?? "Featured"}
        </p>
        <h2 className="mt-3 font-serif text-3xl leading-tight text-ink md:text-4xl">{article.title}</h2>
        {article.excerpt ? <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">{article.excerpt}</p> : null}
        <p className="mt-4 text-xs tracking-wide text-muted">
          {formatArticleDate(article.published_at)} · {readingTimeLabel(article.reading_time_minutes)}
        </p>
        <Link
          href={`/blog/${article.slug}`}
          className="mt-6 inline-flex bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-hover"
        >
          Read Article
        </Link>
      </div>
    </article>
  );
}
