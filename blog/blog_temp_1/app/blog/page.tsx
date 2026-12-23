import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import {
  getAllArticles,
  getAllCategories,
  getFeaturedArticle,
} from "@/lib/articles";
import { BlogBrowser } from "@/components/blog/blog-browser";
import { NewsletterSection } from "@/components/sections/newsletter-section";

export const metadata: Metadata = {
  title: "Journal Archive",
  description: `Browse every essay, studio visit, and cultural dispatch published in ${siteConfig.name}. Filter by desk or search by topic and author.`,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `Journal Archive · ${siteConfig.name}`,
    description: `Browse every essay, studio visit, and cultural dispatch published in ${siteConfig.name}.`,
    url: `${siteConfig.url}/blog`,
  },
};

export default function BlogPage() {
  const articles = getAllArticles();
  const categories = getAllCategories();
  const featured = getFeaturedArticle();

  return (
    <>
      <section className="editorial-container pt-14 pb-20 lg:pt-20 lg:pb-24">
        <header className="max-w-3xl space-y-5 mb-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            The Archive · {articles.length} Essays
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-[-0.025em] text-foreground">
            Essays &amp; Field Notes
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-muted max-w-2xl">
            Long-form writing on adaptive architecture, quiet craft, independent
            publishing, and deliberate everyday living—organized by desk or
            searchable by keyword.
          </p>
        </header>

        <BlogBrowser
          articles={articles}
          categories={categories}
          featuredSlug={featured.slug}
        />
      </section>

      <NewsletterSection />
    </>
  );
}
