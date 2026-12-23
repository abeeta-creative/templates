import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  getAdjacentArticles,
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/articles";
import { absoluteUrl, formatDate } from "@/lib/utils";
import { ArticleBody } from "@/components/blog/article-body";
import { ArticleCard } from "@/components/blog/article-card";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { ShareButtons } from "@/components/blog/share-buttons";
import { NewsletterSection } from "@/components/sections/newsletter-section";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  const canonicalUrl = absoluteUrl(siteConfig.url, `/blog/${article.slug}`);

  return {
    title: article.title,
    description: article.excerpt,
    authors: [{ name: article.author.name }],
    keywords: article.tags,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      authors: [article.author.name],
      section: article.category.name,
      tags: article.tags,
      images: [
        {
          url: article.featuredImage,
          width: 1400,
          height: 933,
          alt: article.featuredImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.featuredImage],
    },
  };
}

function ArticlePageFallback() {
  return (
    <div className="pt-12 pb-20 lg:pt-16 animate-pulse">
      <div className="editorial-container max-w-4xl text-center space-y-6 mb-12">
        <div className="h-3 w-48 bg-surface mx-auto" />
        <div className="h-14 w-3/4 bg-surface mx-auto" />
        <div className="h-6 w-2/3 bg-surface mx-auto" />
      </div>
      <div className="editorial-container max-w-6xl mb-14">
        <div className="aspect-[16/9] w-full bg-surface" />
      </div>
      <div className="editorial-container max-w-[46rem] space-y-4">
        <div className="h-4 w-full bg-surface" />
        <div className="h-4 w-11/12 bg-surface" />
        <div className="h-4 w-5/6 bg-surface" />
      </div>
    </div>
  );
}

export default function ArticlePage({ params }: ArticlePageProps) {
  return (
    <Suspense fallback={<ArticlePageFallback />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(article, 3);
  const { previous, next } = getAdjacentArticles(article.slug);
  const canonicalUrl = absoluteUrl(siteConfig.url, `/blog/${article.slug}`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: [absoluteUrl(siteConfig.url, article.featuredImage)],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: {
      "@type": "Person",
      name: article.author.name,
      jobTitle: article.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    articleSection: article.category.name,
    keywords: article.tags.join(", "),
  };

  return (
    <>
      <ReadingProgress />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="pt-12 pb-20 lg:pt-16">
        {/* Article Header */}
        <header className="editorial-container max-w-4xl text-center space-y-6 mb-12">
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] uppercase tracking-[0.18em]">
            <Link
              href={`/category/${article.category.slug}`}
              className="font-medium text-accent hover:text-accent-hover transition-colors"
            >
              {article.category.name}
            </Link>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <time dateTime={article.publishedAt} className="text-subtle">
              {formatDate(article.publishedAt)}
            </time>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-1.5 text-subtle">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {article.readingTime} min read
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.07] tracking-[-0.025em] text-foreground">
            {article.title}
          </h1>

          <p className="font-serif italic text-lg sm:text-[21px] leading-[1.5] text-muted max-w-2xl mx-auto">
            {article.subtitle}
          </p>

          <div className="pt-2 flex items-center justify-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full bg-surface shrink-0">
              <Image
                src={article.author.avatar}
                alt={article.author.name}
                fill
                sizes="40px"
                className="object-cover object-top"
              />
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-foreground leading-tight">
                {article.author.name}
              </p>
              <p className="text-xs text-subtle leading-tight mt-0.5">
                {article.author.role} · {article.author.location}
              </p>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <figure className="editorial-container max-w-6xl mb-14 lg:mb-16">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface">
            <Image
              src={article.featuredImage}
              alt={article.featuredImageAlt}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover"
            />
          </div>
          {article.featuredImageCaption && (
            <figcaption className="mt-3 text-center text-xs italic text-subtle">
              {article.featuredImageCaption}
            </figcaption>
          )}
        </figure>

        {/* Article Body */}
        <div className="editorial-container max-w-[46rem]">
          <ArticleBody blocks={article.content} />

          {/* Tags & Sharing */}
          <div className="mt-14 pt-8 border-t border-border space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-[0.16em] text-subtle mr-2">
                Topics
              </span>
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-border bg-surface/60 px-3 py-1 text-[11px] uppercase tracking-[0.1em] text-muted rounded-[2px]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <ShareButtons title={article.title} url={canonicalUrl} />
          </div>

          {/* Author Biography Card */}
          <div className="mt-12 border border-border bg-card p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
            <div className="relative h-20 w-20 overflow-hidden bg-surface shrink-0">
              <Image
                src={article.author.avatar}
                alt={`Portrait of ${article.author.name}`}
                fill
                sizes="80px"
                className="object-cover object-top"
              />
            </div>
            <div className="space-y-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                Written by
              </p>
              <h2 className="font-serif text-2xl text-foreground">
                {article.author.name}
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {article.author.longBio}
              </p>
            </div>
          </div>

          {/* Previous / Next Navigation */}
          <nav
            aria-label="Article pagination"
            className="mt-14 pt-10 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-8"
          >
            <div>
              {previous && (
                <Link
                  href={`/blog/${previous.slug}`}
                  className="group block space-y-2"
                >
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.15em] text-subtle group-hover:text-accent transition-colors">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Previous essay
                  </span>
                  <p className="font-serif text-xl leading-snug text-foreground group-hover:text-accent transition-colors">
                    {previous.title}
                  </p>
                </Link>
              )}
            </div>
            <div className="sm:text-right">
              {next && (
                <Link
                  href={`/blog/${next.slug}`}
                  className="group inline-block space-y-2"
                >
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.15em] text-subtle group-hover:text-accent transition-colors">
                    Next essay
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="font-serif text-xl leading-snug text-foreground group-hover:text-accent transition-colors">
                    {next.title}
                  </p>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="border-t border-border bg-card/50 py-20">
          <div className="editorial-container">
            <div className="flex items-end justify-between border-b border-border pb-5 mb-10">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent mb-1">
                  Continue Reading
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
                  Related essays
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-xs font-medium uppercase tracking-[0.14em] text-foreground hover:text-accent transition-colors pb-1"
              >
                All essays
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection />
    </>
  );
}
