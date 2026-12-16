import Link from "next/link";
import { cn } from "@/lib/cn";
import type { BlogCategory } from "@/lib/repositories/blog";

function hrefFor(category: string, search: string) {
  const params = new URLSearchParams();
  if (search) params.set("q", search);
  if (category) params.set("category", category);
  const query = params.toString();
  return query ? `/blog?${query}` : "/blog";
}

export function ArticleFilters({
  categories,
  category,
  search,
}: {
  categories: BlogCategory[];
  category: string;
  search: string;
}) {
  return (
    <div className="flex flex-col gap-6">
      <form action="/blog" method="get" className="flex flex-col gap-3 sm:flex-row" role="search">
        <label htmlFor="article-search" className="sr-only">
          Search articles
        </label>
        <input
          id="article-search"
          name="q"
          defaultValue={search}
          placeholder="Search articles"
          className="w-full border border-line bg-card px-3.5 py-3 text-sm"
        />
        {category ? <input type="hidden" name="category" value={category} /> : null}
        <button type="submit" className="cursor-pointer border border-line bg-card px-5 py-3 text-sm text-ink hover:text-accent">
          Search
        </button>
      </form>
      <div className="flex flex-wrap gap-2" aria-label="Article categories">
        <Link
          href={hrefFor("", search)}
          aria-current={category ? undefined : "page"}
          className={cn(
            "border border-line px-3 py-2 text-sm text-muted hover:text-ink",
            !category && "border-accent text-ink",
          )}
        >
          All Articles
        </Link>
        {categories.map((item) => (
          <Link
            key={item.slug}
            href={hrefFor(item.slug, search)}
            aria-current={category === item.slug ? "page" : undefined}
            className={cn(
              "border border-line px-3 py-2 text-sm text-muted hover:text-ink",
              category === item.slug && "border-accent text-ink",
            )}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
