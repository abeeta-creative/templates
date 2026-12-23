import Image from "next/image";
import Link from "next/link";
import type { EnrichedArticle } from "@/lib/articles";
import { formatDate } from "@/lib/utils";

interface ArticleCardProps {
  article: EnrichedArticle;
  variant?: "default" | "horizontal" | "minimal";
  priority?: boolean;
  indexNumber?: string;
}

export function ArticleCard({
  article,
  variant = "default",
  priority = false,
  indexNumber,
}: ArticleCardProps) {
  if (variant === "minimal") {
    return (
      <article className="group flex items-start gap-5 py-5 border-b border-border/80 last:border-b-0">
        {indexNumber && (
          <span className="font-serif italic text-2xl text-accent/80 leading-none pt-0.5 tabular-nums w-8 shrink-0">
            {indexNumber}
          </span>
        )}
        <div className="min-w-0 flex-1 space-y-2">
          <Link
            href={`/category/${article.category.slug}`}
            className="text-[10px] font-medium uppercase tracking-[0.16em] text-accent hover:text-accent-hover transition-colors"
          >
            {article.category.name}
          </Link>
          <h3 className="font-serif text-xl leading-[1.25] tracking-[-0.01em] text-foreground">
            <Link
              href={`/blog/${article.slug}`}
              className="hover:text-accent transition-colors"
            >
              {article.title}
            </Link>
          </h3>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-subtle">
            <span>{article.author.name}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime} min read</span>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article className="group grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-7 py-7 border-b border-border/80 first:pt-0">
        <Link
          href={`/blog/${article.slug}`}
          className="relative sm:col-span-5 aspect-[16/10] overflow-hidden bg-surface block"
        >
          <Image
            src={article.featuredImage}
            alt={article.featuredImageAlt}
            fill
            sizes="(max-width: 640px) 100vw, 35vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>
        <div className="sm:col-span-7 flex flex-col justify-center space-y-3">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.15em]">
            <Link
              href={`/category/${article.category.slug}`}
              className="font-medium text-accent hover:text-accent-hover transition-colors"
            >
              {article.category.name}
            </Link>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <span className="text-subtle">{formatDate(article.publishedAt)}</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-[26px] leading-[1.2] tracking-[-0.015em] text-foreground">
            <Link
              href={`/blog/${article.slug}`}
              className="hover:text-accent transition-colors"
            >
              {article.title}
            </Link>
          </h3>
          <p className="text-sm leading-relaxed text-muted line-clamp-2 max-w-xl">
            {article.excerpt}
          </p>
          <div className="flex items-center gap-2.5 text-xs text-subtle pt-1">
            <span className="text-foreground/80 font-medium">{article.author.name}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime} min read</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col h-full">
      <Link
        href={`/blog/${article.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-surface mb-5 block"
      >
        <Image
          src={article.featuredImage}
          alt={article.featuredImageAlt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.15em] mb-2.5">
        <Link
          href={`/category/${article.category.slug}`}
          className="font-medium text-accent hover:text-accent-hover transition-colors"
        >
          {article.category.name}
        </Link>
        <span className="text-border" aria-hidden="true">
          /
        </span>
        <span className="text-subtle">{article.readingTime} min read</span>
      </div>

      <h3 className="font-serif text-2xl leading-[1.2] tracking-[-0.015em] text-foreground mb-2.5">
        <Link
          href={`/blog/${article.slug}`}
          className="hover:text-accent transition-colors"
        >
          {article.title}
        </Link>
      </h3>

      <p className="text-sm leading-relaxed text-muted line-clamp-3 mb-5 flex-1">
        {article.excerpt}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-border/70 text-xs text-subtle">
        <span className="text-foreground/85 font-medium">{article.author.name}</span>
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      </div>
    </article>
  );
}
