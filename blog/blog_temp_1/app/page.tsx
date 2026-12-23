import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  getAllArticles,
  getAllAuthors,
  getAllCategories,
  getArticlesByCategory,
  getFeaturedArticle,
  getLatestArticles,
  getPopularArticles,
} from "@/lib/articles";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ArticleCard } from "@/components/blog/article-card";
import { AuthorSpotlight } from "@/components/sections/author-spotlight";
import { NewsletterSection } from "@/components/sections/newsletter-section";
import { AboutPreviewSection } from "@/components/sections/about-preview";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} — ${siteConfig.tagline}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const featured = getFeaturedArticle();
  const latest = getLatestArticles(6, featured.slug);
  const popular = getPopularArticles(4);
  const categories = getAllCategories();
  const authors = getAllAuthors();
  const allArticles = getAllArticles();

  const countsByAuthor: Record<string, number> = {};
  for (const author of authors) {
    countsByAuthor[author.slug] = allArticles.filter(
      (a) => a.authorSlug === author.slug
    ).length;
  }

  // Pick 3 rich categories for curated homepage collections
  const showcaseCategories = categories.slice(0, 3);

  return (
    <>
      {/* 1. Featured Article Hero */}
      <HeroSection article={featured} />

      {/* 2. Latest Articles + Popular Articles Rail */}
      <section className="editorial-container py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Latest stories column */}
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="Latest Dispatches"
              title="Recently published"
              href="/blog"
              linkLabel="All essays"
            />
            <div className="divide-y divide-border/80">
              {latest.slice(0, 4).map((article) => (
                <ArticleCard
                  key={article.slug}
                  article={article}
                  variant="horizontal"
                />
              ))}
            </div>
          </div>

          {/* Popular / Most Read sidebar */}
          <aside className="lg:col-span-4 lg:border-l lg:border-border lg:pl-10">
            <div className="lg:sticky lg:top-28">
              <div className="border-b border-border pb-4 mb-2">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent mb-1">
                  Reader Favorites
                </p>
                <h2 className="font-serif text-3xl tracking-[-0.015em] text-foreground">
                  Most read
                </h2>
              </div>
              <div>
                {popular.map((article, idx) => (
                  <ArticleCard
                    key={article.slug}
                    article={article}
                    variant="minimal"
                    indexNumber={`0${idx + 1}`}
                  />
                ))}
              </div>

              {/* Quick browse categories */}
              <div className="mt-10 pt-8 border-t border-border space-y-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-subtle">
                  Explore Desks
                </p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      className="border border-border bg-card px-3 py-1.5 text-[11px] uppercase tracking-[0.13em] text-muted hover:border-foreground hover:text-foreground transition-colors rounded-[2px]"
                    >
                      {cat.shortLabel}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. Category-Based Article Collections */}
      <section className="border-t border-border bg-card/50 py-20 lg:py-24">
        <div className="editorial-container space-y-20">
          {showcaseCategories.map((category) => {
            const catArticles = getArticlesByCategory(category.slug).slice(0, 3);
            if (catArticles.length === 0) return null;
            return (
              <div key={category.slug}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-5 mb-10">
                  <div className="space-y-2 max-w-xl">
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                      From the Desk
                    </p>
                    <h2 className="font-serif text-3xl sm:text-[36px] leading-[1.12] tracking-[-0.02em] text-foreground">
                      {category.name}
                    </h2>
                    <p className="text-sm text-muted leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                  <Link
                    href={`/category/${category.slug}`}
                    className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-foreground hover:text-accent transition-colors shrink-0 pb-1"
                  >
                    More in {category.shortLabel}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                  {catArticles.map((article) => (
                    <ArticleCard key={article.slug} article={article} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Author Spotlight */}
      <AuthorSpotlight authors={authors} countsByAuthor={countsByAuthor} />

      {/* 5. Newsletter Section */}
      <NewsletterSection />

      {/* 6. About Preview */}
      <AboutPreviewSection />
    </>
  );
}
