import { connection } from "next/server";
import { Suspense } from "react";
import Link from "next/link";
import { ArticleFilters } from "@/components/blog/ArticleFilters";
import { BlogCard } from "@/components/blog/BlogCard";
import { FeaturedArticle } from "@/components/blog/FeaturedArticle";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { SubscribeButton } from "@/components/subscription/SubscribeButton";
import { PAGE_SIZE, pageNumber, sanitizeSearch, categorySlug } from "@/lib/blog/query";
import { pageMetadata } from "@/lib/metadata";
import { getFeaturedArticle, listArticles, listCategories } from "@/lib/repositories/blog";

export const metadata = pageMetadata({
  title: "Salesforce Insights",
  description:
    "Practical tutorials, technical perspectives and lessons from a decade of Salesforce experience.",
  path: "/blog",
});

export default function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; page?: string }>;
}) {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="The Knowledge Journal"
          title="Salesforce Insights"
          description="Practical tutorials, technical perspectives and lessons from a decade of Salesforce experience."
        />
        <Suspense fallback={<p className="mt-12 text-sm text-muted">Loading articles.</p>}>
          <BlogListing searchParams={searchParams} />
        </Suspense>
        <NewsletterPrompt />
      </Container>
    </section>
  );
}

async function BlogListing({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; page?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const search = sanitizeSearch(params.q);
  const category = categorySlug(params.category);
  const page = pageNumber(params.page);
  const [categories, featured, listing] = await Promise.all([
    listCategories(),
    getFeaturedArticle(),
    listArticles({ search, category, page }),
  ]);
  const pageCount = Math.max(1, Math.ceil(listing.total / PAGE_SIZE));
  const showFeatured = Boolean(featured) && !search && !category && page === 1;

  function pageHref(nextPage: number) {
    const query = new URLSearchParams();
    if (search) query.set("q", search);
    if (category) query.set("category", category);
    if (nextPage > 1) query.set("page", String(nextPage));
    const value = query.toString();
    return value ? `/blog?${value}` : "/blog";
  }

  return (
    <>
        {listing.total === 0 && !search && !category ? (
          <p className="mt-12 max-w-xl text-base leading-relaxed text-muted">
            New Salesforce insights are coming soon. Subscribe to receive updates when new articles are published.
          </p>
        ) : (
          <div className="mt-12 space-y-12">
            {showFeatured && featured ? <FeaturedArticle article={featured} /> : null}
            <ArticleFilters categories={categories} category={category} search={search} />
            {listing.articles.length === 0 ? (
              <p className="text-sm leading-relaxed text-muted">No articles match this search.</p>
            ) : (
              <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-3">
                {listing.articles.map((article) => (
                  <BlogCard key={article.id} article={article} />
                ))}
              </div>
            )}
            {pageCount > 1 ? (
              <nav aria-label="Pagination" className="flex gap-4 text-sm">
                {page > 1 ? (
                  <Link href={pageHref(page - 1)} className="text-ink underline decoration-line underline-offset-4">
                    Previous
                  </Link>
                ) : null}
                <p className="text-muted">
                  Page {page} of {pageCount}
                </p>
                {page < pageCount ? (
                  <Link href={pageHref(page + 1)} className="text-ink underline decoration-line underline-offset-4">
                    Next
                  </Link>
                ) : null}
              </nav>
            ) : null}
          </div>
        )}
    </>
  );
}

function NewsletterPrompt() {
  return (
    <div className="mt-20 border border-line bg-canvas-muted px-6 py-10 md:px-10">
      <h2 className="font-serif text-3xl text-ink">Never miss an insight.</h2>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted md:text-base">
        Get practical Salesforce tutorials, technical insights and new articles delivered directly to your inbox.
      </p>
      <div className="mt-6">
        <SubscribeButton variant="solid" sourcePage="/blog" label="Subscribe to Salesforce Insights" />
      </div>
    </div>
  );
}
