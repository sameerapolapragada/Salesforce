import { connection } from "next/server";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleContent } from "@/components/blog/ArticleContent";
import { ArticleCover } from "@/components/blog/ArticleCover";
import { ProfileImage } from "@/components/ProfileImage";
import { RelatedArticles } from "@/components/blog/RelatedArticles";
import { ShareArticle } from "@/components/blog/ShareArticle";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { Container } from "@/components/Container";
import { SubscribeButton } from "@/components/subscription/SubscribeButton";
import { getService, serviceLabel } from "@/data/services";
import { siteConfig } from "@/data/site";
import { formatArticleDate, readingTimeLabel } from "@/lib/blog/format";
import { getPublishedArticle, listRelatedArticles } from "@/lib/repositories/blog";
import { publicCoverSrc } from "@/lib/blog/cover";
import { absoluteUrl, siteUrl } from "@/lib/site-url";

type ArticleRouteProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ArticleRouteProps): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const article = await getPublishedArticle(slug);
  if (!article) return { title: "Article", robots: { index: false, follow: false } };

  const title = article.seo_title || article.title;
  const description = article.seo_description || article.excerpt;
  const canonical = `/blog/${article.slug}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      publishedTime: article.published_at,
      modifiedTime: article.updated_at,
      images: publicCoverSrc(article.cover_image_url)
        ? [{ url: article.cover_image_url?.startsWith("https://") ? article.cover_image_url : absoluteUrl(article.cover_image_url ?? "") }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: publicCoverSrc(article.cover_image_url)
        ? [article.cover_image_url?.startsWith("https://") ? article.cover_image_url : absoluteUrl(article.cover_image_url ?? "")]
        : undefined,
    },
  };
}

export default function ArticlePage({ params }: ArticleRouteProps) {
  return (
    <Suspense fallback={<article className="py-16 md:py-24"><p className="px-6 text-sm text-muted">Loading article.</p></article>}>
      <ArticleBody params={params} />
    </Suspense>
  );
}

async function ArticleBody({ params }: ArticleRouteProps) {
  await connection();
  const { slug } = await params;
  const article = await getPublishedArticle(slug);
  if (!article) notFound();

  const related = await listRelatedArticles(article);
  const service = article.related_service_id ? getService(article.related_service_id) : undefined;
  const url = absoluteUrl(`/blog/${article.slug}`);
  const cover = publicCoverSrc(article.cover_image_url);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: article.title,
      description: article.excerpt,
      datePublished: article.published_at,
      dateModified: article.updated_at,
      author: { "@type": "Person", name: article.author_name, url: siteUrl() },
      mainEntityOfPage: url,
      image: cover ? absoluteUrl(cover) : undefined,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
  ];

  return (
    <article className="py-16 md:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container>
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/blog" className="hover:text-ink">
                Blog
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">{article.title}</li>
          </ol>
        </nav>

        {article.category ? (
          <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            <Link href={`/blog?category=${article.category.slug}`}>{article.category.name}</Link>
          </p>
        ) : null}
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-ink md:text-5xl">{article.title}</h1>
        <div className="mt-5 flex items-center gap-3">
          <ProfileImage decorative sizes="48px" className="h-12 w-12 shrink-0 rounded-full border border-line" />
          <p className="text-sm text-muted">
            {article.author_name} · {formatArticleDate(article.published_at)} · Updated {formatArticleDate(article.updated_at)} ·{" "}
            {readingTimeLabel(article.reading_time_minutes)}
          </p>
        </div>
        {cover ? (
          <ArticleCover
            src={cover}
            alt={article.cover_image_alt || ""}
            sizes="(min-width: 768px) 720px, 100vw"
            preload
            className="mt-10"
          />
        ) : null}

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px]">
          <ArticleContent markdown={article.content} />
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <TableOfContents markdown={article.content} />
          </aside>
        </div>

        <div className="mt-12">
          <ShareArticle title={article.title} url={url} />
        </div>
        <div className="mt-14">
          <RelatedArticles articles={related} />
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <section className="border border-line bg-canvas-muted p-6">
            <h2 className="font-serif text-2xl text-ink">Stay ahead with Salesforce.</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Subscribe to Salesforce Insights for practical tutorials, technical perspectives and the latest Salesforce updates.
            </p>
            <div className="mt-5">
              <SubscribeButton
                variant="solid"
                sourcePage={`/blog/${article.slug}`}
                sourceArticleId={article.id}
                label="Subscribe to Salesforce Insights"
              />
            </div>
          </section>
          <section className="border border-line bg-card p-6">
            <h2 className="font-serif text-2xl text-ink">
              {service ? service.name : "Discuss a Salesforce requirement"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {service
                ? `${service.summary} Starting at ${service.price}.`
                : "Ask about a consulting engagement."}
            </p>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm">
              <Link
                href={service ? `/contact?service=${service.id}` : "/contact?service=general-inquiry"}
                className="bg-accent px-5 py-3 font-medium text-white hover:bg-accent-hover"
              >
                {service ? `Inquire about ${serviceLabel(service.id)}` : "Start an inquiry"}
              </Link>
              <Link href="/services" className="text-ink underline decoration-line underline-offset-4 hover:text-accent">
                View services and pricing
              </Link>
            </div>
          </section>
        </div>
      </Container>
    </article>
  );
}
