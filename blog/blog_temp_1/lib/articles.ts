import { articles } from "@/data/articles";
import { authors } from "@/data/authors";
import { categories } from "@/data/categories";
import type { Article, Author, Category } from "@/data/types";

export interface EnrichedArticle extends Article {
  author: Author;
  category: Category;
}

const authorMap = new Map<string, Author>(authors.map((a) => [a.slug, a]));
const categoryMap = new Map<string, Category>(categories.map((c) => [c.slug, c]));

function enrich(article: Article): EnrichedArticle {
  const author = authorMap.get(article.authorSlug) ?? authors[0];
  const category = categoryMap.get(article.categorySlug) ?? categories[0];
  return { ...article, author, category };
}

/** Return all articles sorted newest first */
export function getAllArticles(): EnrichedArticle[] {
  return [...articles]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .map(enrich);
}

/** Return a single article by slug, or undefined */
export function getArticleBySlug(slug: string): EnrichedArticle | undefined {
  const found = articles.find((a) => a.slug === slug);
  return found ? enrich(found) : undefined;
}

/** Return the primary featured article (fallback: newest) */
export function getFeaturedArticle(): EnrichedArticle {
  const all = getAllArticles();
  return all.find((a) => a.featured) ?? all[0];
}

/** Return popular articles (up to limit) */
export function getPopularArticles(limit = 4): EnrichedArticle[] {
  const all = getAllArticles();
  const popular = all.filter((a) => a.popular);
  return (popular.length >= limit ? popular : all).slice(0, limit);
}

/** Return latest articles excluding an optional slug */
export function getLatestArticles(limit = 6, excludeSlug?: string): EnrichedArticle[] {
  return getAllArticles()
    .filter((a) => a.slug !== excludeSlug)
    .slice(0, limit);
}

/** Return all categories */
export function getAllCategories(): Category[] {
  return categories;
}

/** Return a single category by slug */
export function getCategoryBySlug(slug: string): Category | undefined {
  return categoryMap.get(slug);
}

/** Return all articles belonging to a category */
export function getArticlesByCategory(categorySlug: string): EnrichedArticle[] {
  return getAllArticles().filter((a) => a.categorySlug === categorySlug);
}

/** Return article count per category */
export function getCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const cat of categories) {
    counts[cat.slug] = 0;
  }
  for (const article of articles) {
    counts[article.categorySlug] = (counts[article.categorySlug] ?? 0) + 1;
  }
  return counts;
}

/** Return all authors */
export function getAllAuthors(): Author[] {
  return authors;
}

/** Return an author by slug */
export function getAuthorBySlug(slug: string): Author | undefined {
  return authorMap.get(slug);
}

/** Return articles written by an author */
export function getArticlesByAuthor(authorSlug: string): EnrichedArticle[] {
  return getAllArticles().filter((a) => a.authorSlug === authorSlug);
}

/** Return related articles based on same category and shared tags */
export function getRelatedArticles(article: EnrichedArticle, limit = 3): EnrichedArticle[] {
  const candidates = getAllArticles().filter((a) => a.slug !== article.slug);
  const scored = candidates.map((candidate) => {
    let score = 0;
    if (candidate.categorySlug === article.categorySlug) score += 4;
    const sharedTags = candidate.tags.filter((tag) => article.tags.includes(tag));
    score += sharedTags.length * 2;
    if (candidate.authorSlug === article.authorSlug) score += 1;
    return { candidate, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

/** Return adjacent (previous & next) articles in chronological order */
export function getAdjacentArticles(slug: string): {
  previous: EnrichedArticle | null;
  next: EnrichedArticle | null;
} {
  const all = getAllArticles();
  const index = all.findIndex((a) => a.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index < all.length - 1 ? all[index + 1] : null,
    next: index > 0 ? all[index - 1] : null,
  };
}
