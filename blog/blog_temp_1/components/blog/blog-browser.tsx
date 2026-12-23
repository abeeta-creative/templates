"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import type { EnrichedArticle } from "@/lib/articles";
import type { Category } from "@/data/types";
import { cn, formatDate } from "@/lib/utils";
import { ArticleCard } from "@/components/blog/article-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface BlogBrowserProps {
  articles: EnrichedArticle[];
  categories: Category[];
  featuredSlug: string;
}

const PAGE_SIZE = 6;

export function BlogBrowser({
  articles,
  categories,
  featuredSlug,
}: BlogBrowserProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "all" ||
        article.categorySlug === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      return (
        article.title.toLowerCase().includes(normalizedQuery) ||
        article.subtitle.toLowerCase().includes(normalizedQuery) ||
        article.excerpt.toLowerCase().includes(normalizedQuery) ||
        article.author.name.toLowerCase().includes(normalizedQuery) ||
        article.category.name.toLowerCase().includes(normalizedQuery) ||
        article.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [articles, selectedCategory, normalizedQuery]);

  const showFeaturedBanner =
    selectedCategory === "all" && normalizedQuery.length === 0;
  const featuredArticle = showFeaturedBanner
    ? articles.find((a) => a.slug === featuredSlug) ?? articles[0]
    : null;

  const gridArticles = showFeaturedBanner
    ? filtered.filter((a) => a.slug !== featuredArticle?.slug)
    : filtered;

  const visibleArticles = gridArticles.slice(0, visibleCount);
  const hasMore = visibleCount < gridArticles.length;

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    setVisibleCount(PAGE_SIZE);
  };

  const handleReset = () => {
    setQuery("");
    setSelectedCategory("all");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="space-y-12">
      {/* Search & Filter Controls */}
      <div
        id="search"
        className="scroll-mt-24 border-y border-border py-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"
      >
        {/* Category pills */}
        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => handleCategoryChange("all")}
            className={cn(
              "px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors rounded-[2px] cursor-pointer",
              selectedCategory === "all"
                ? "bg-foreground text-background font-medium"
                : "border border-border bg-transparent text-muted hover:border-foreground hover:text-foreground"
            )}
          >
            All ({articles.length})
          </button>
          {categories.map((cat) => {
            const count = articles.filter((a) => a.categorySlug === cat.slug).length;
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(cat.slug)}
                className={cn(
                  "px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors rounded-[2px] cursor-pointer",
                  active
                    ? "bg-foreground text-background font-medium"
                    : "border border-border bg-transparent text-muted hover:border-foreground hover:text-foreground"
                )}
              >
                {cat.shortLabel} ({count})
              </button>
            );
          })}
        </div>

        {/* Search field */}
        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-subtle"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Search essays, topics, authors..."
            aria-label="Search articles"
            className="pl-10 pr-9 h-10 bg-card"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-subtle hover:text-foreground cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Featured highlight when unfiltered */}
      {featuredArticle && (
        <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-border">
          <Link
            href={`/blog/${featuredArticle.slug}`}
            className="relative lg:col-span-7 aspect-[16/10] w-full overflow-hidden bg-surface block"
          >
            <Image
              src={featuredArticle.featuredImage}
              alt={featuredArticle.featuredImageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </Link>
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.16em]">
              <span className="text-accent font-medium">Featured Essay</span>
              <span className="text-border" aria-hidden="true">
                /
              </span>
              <Link
                href={`/category/${featuredArticle.category.slug}`}
                className="text-muted hover:text-accent transition-colors"
              >
                {featuredArticle.category.name}
              </Link>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl leading-[1.12] tracking-[-0.02em] text-foreground">
              <Link
                href={`/blog/${featuredArticle.slug}`}
                className="hover:text-accent transition-colors"
              >
                {featuredArticle.title}
              </Link>
            </h2>
            <p className="text-[15.5px] leading-relaxed text-muted">
              {featuredArticle.subtitle}
            </p>
            <div className="flex items-center gap-2.5 text-xs text-subtle pt-2">
              <span className="text-foreground/90 font-medium">
                {featuredArticle.author.name}
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={featuredArticle.publishedAt}>
                {formatDate(featuredArticle.publishedAt)}
              </time>
              <span aria-hidden="true">·</span>
              <span>{featuredArticle.readingTime} min read</span>
            </div>
            <div className="pt-3">
              <Link
                href={`/blog/${featuredArticle.slug}`}
                className="inline-flex items-center gap-2 border-b border-foreground pb-1 text-xs font-medium uppercase tracking-[0.15em] text-foreground hover:border-accent hover:text-accent transition-colors"
              >
                Read the essay
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Results count */}
      {!showFeaturedBanner && (
        <div className="flex items-center justify-between text-xs text-subtle">
          <p>
            Showing{" "}
            <span className="text-foreground font-medium">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "essay" : "essays"}
            {selectedCategory !== "all" && (
              <>
                {" "}
                in{" "}
                <span className="text-foreground font-medium">
                  {categories.find((c) => c.slug === selectedCategory)?.name}
                </span>
              </>
            )}
            {normalizedQuery && (
              <>
                {" "}
                matching “<span className="text-foreground">{query}</span>”
              </>
            )}
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="uppercase tracking-[0.14em] text-accent hover:text-accent-hover cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Article grid or empty state */}
      {visibleArticles.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="border border-border bg-surface/50 py-20 px-6 text-center space-y-4">
          <p className="font-serif text-2xl text-foreground">
            No essays match your search.
          </p>
          <p className="text-sm text-muted max-w-md mx-auto">
            Try another keyword or clear the active category filter to explore the
            full journal archive.
          </p>
          <div className="pt-2">
            <Button variant="outline" onClick={handleReset}>
              View all essays
            </Button>
          </div>
        </div>
      )}

      {/* Load more pagination */}
      {hasMore && (
        <div className="pt-6 text-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
          >
            Load more essays ({gridArticles.length - visibleCount} remaining)
          </Button>
        </div>
      )}
    </div>
  );
}
