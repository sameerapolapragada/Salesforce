import Link from "next/link";
import { ArticleCover } from "@/components/blog/ArticleCover";
import { publicCoverSrc } from "@/lib/blog/cover";
import { formatArticleDate, readingTimeLabel } from "@/lib/blog/format";
import type { BlogCard as BlogCardData } from "@/lib/repositories/blog";

function Cover({ article }: { article: BlogCardData }) {
  const remote = publicCoverSrc(article.cover_image_url);
  if (!remote) {
    return <div className="aspect-[16/9] border border-line bg-canvas-muted" aria-hidden="true" />;
  }

  return (
    <ArticleCover
      src={remote}
      alt={article.cover_image_alt || ""}
      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
    />
  );
}

export function BlogCard({ article }: { article: BlogCardData }) {
  return (
    <article className="flex h-full flex-col">
      <Cover article={article} />
      {article.category ? (
        <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
          {article.category.name}
        </p>
      ) : null}
      <h2 className="mt-3 font-serif text-2xl leading-snug text-ink">
        <Link href={`/blog/${article.slug}`} className="hover:text-accent">
          {article.title}
        </Link>
      </h2>
      {article.excerpt ? <p className="mt-3 text-sm leading-relaxed text-muted">{article.excerpt}</p> : null}
      <p className="mt-4 text-xs tracking-wide text-muted">
        {formatArticleDate(article.published_at)} · {readingTimeLabel(article.reading_time_minutes)}
      </p>
      <Link
        href={`/blog/${article.slug}`}
        className="mt-5 text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:text-accent"
      >
        Read Article
      </Link>
    </article>
  );
}
