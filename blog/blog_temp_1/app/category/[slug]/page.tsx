import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  getAllCategories,
  getArticlesByCategory,
  getCategoryBySlug,
} from "@/lib/articles";
import { cn, formatDate } from "@/lib/utils";
import { ArticleCard } from "@/components/blog/article-card";
import { NewsletterSection } from "@/components/sections/newsletter-section";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCategories().map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };

  return {
    title: category.name,
    description: category.description,
    alternates: {
      canonical: `/category/${category.slug}`,
    },
    openGraph: {
      title: `${category.name} · ${siteConfig.name}`,
      description: category.description,
      url: `${siteConfig.url}/category/${category.slug}`,
      images: [
        {
          url: category.coverImage,
          width: 1400,
          height: 933,
          alt: category.coverAlt,
        },
      ],
    },
  };
}

function CategoryPageFallback() {
  return (
    <section className="editorial-container pt-14 pb-20 lg:pt-20 lg:pb-24">
      <div className="max-w-3xl space-y-5 mb-10 animate-pulse">
        <div className="h-3 w-40 bg-surface" />
        <div className="h-14 w-72 bg-surface" />
        <div className="h-5 w-full max-w-xl bg-surface" />
      </div>
      <div className="h-14 border-y border-border mb-14" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center animate-pulse">
        <div className="lg:col-span-7 aspect-[16/10] bg-surface" />
        <div className="lg:col-span-5 space-y-4">
          <div className="h-3 w-32 bg-surface" />
          <div className="h-10 w-full bg-surface" />
          <div className="h-20 w-full bg-surface" />
        </div>
      </div>
    </section>
  );
}

export default function CategoryPage({ params }: CategoryPageProps) {
  return (
    <Suspense fallback={<CategoryPageFallback />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    notFound();
  }

  const allCategories = getAllCategories();
  const articles = getArticlesByCategory(category.slug);
  const [featured, ...rest] = articles;

  return (
    <>
      <section className="editorial-container pt-14 pb-20 lg:pt-20 lg:pb-24">
        {/* Category Header */}
        <header className="max-w-3xl space-y-5 mb-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            Editorial Desk · {articles.length}{" "}
            {articles.length === 1 ? "Essay" : "Essays"}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-[-0.025em] text-foreground">
            {category.name}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-muted max-w-2xl">
            {category.description}
          </p>
        </header>

        {/* Quick desk switcher */}
        <nav
          aria-label="Categories"
          className="flex flex-wrap gap-2 border-y border-border py-5 mb-14"
        >
          <Link
            href="/blog"
            className="border border-border bg-transparent px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-muted hover:border-foreground hover:text-foreground transition-colors rounded-[2px]"
          >
            All Essays
          </Link>
          {allCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className={cn(
                "px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors rounded-[2px]",
                cat.slug === category.slug
                  ? "bg-foreground text-background font-medium"
                  : "border border-border bg-transparent text-muted hover:border-foreground hover:text-foreground"
              )}
            >
              {cat.shortLabel}
            </Link>
          ))}
        </nav>

        {/* Featured article in category */}
        {featured && (
          <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 mb-14 border-b border-border">
            <Link
              href={`/blog/${featured.slug}`}
              className="relative lg:col-span-7 aspect-[16/10] w-full overflow-hidden bg-surface block"
            >
              <Image
                src={featured.featuredImage}
                alt={featured.featuredImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </Link>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                Featured in {category.shortLabel}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl leading-[1.12] tracking-[-0.02em] text-foreground">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="hover:text-accent transition-colors"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="text-[15.5px] leading-relaxed text-muted">
                {featured.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 text-xs text-subtle pt-1">
                <span className="font-medium text-foreground">
                  {featured.author.name}
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={featured.publishedAt}>
                  {formatDate(featured.publishedAt)}
                </time>
                <span aria-hidden="true">·</span>
                <span>{featured.readingTime} min read</span>
              </div>
              <div className="pt-2">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="group inline-flex items-center gap-2 border-b border-foreground pb-1 text-xs font-medium uppercase tracking-[0.15em] text-foreground hover:border-accent hover:text-accent transition-colors"
                >
                  Read essay
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Remaining category articles */}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        )}
      </section>

      <NewsletterSection />
    </>
  );
}
