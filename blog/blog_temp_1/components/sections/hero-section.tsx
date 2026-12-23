import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { EnrichedArticle } from "@/lib/articles";
import { siteConfig } from "@/config/site";
import { formatDate } from "@/lib/utils";

interface HeroSectionProps {
  article: EnrichedArticle;
}

export function HeroSection({ article }: HeroSectionProps) {
  return (
    <section className="pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-border">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center">
          {/* Editorial typography column */}
          <div className="lg:col-span-5 space-y-6 animate-editorial-in order-2 lg:order-1">
            <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
              <Link
                href={`/category/${article.category.slug}`}
                className="font-medium text-accent hover:text-accent-hover transition-colors"
              >
                {article.category.name}
              </Link>
              <span className="text-border" aria-hidden="true">
                /
              </span>
              <span className="text-subtle">{siteConfig.issueLabel}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl xl:text-[58px] leading-[1.05] tracking-[-0.025em] text-foreground">
              <Link
                href={`/blog/${article.slug}`}
                className="hover:text-accent transition-colors duration-300"
              >
                {article.title}
              </Link>
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.68] text-muted max-w-lg">
              {article.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-subtle pt-1">
              <span className="font-medium text-foreground">{article.author.name}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
              <span aria-hidden="true">·</span>
              <span>{article.readingTime} min read</span>
            </div>

            <div className="pt-3">
              <Link
                href={`/blog/${article.slug}`}
                className="group inline-flex items-center gap-3 bg-foreground text-background px-6 py-3.5 text-xs font-medium uppercase tracking-[0.15em] hover:bg-accent transition-colors rounded-[2px]"
              >
                Read featured essay
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Hero photograph column */}
          <div className="lg:col-span-7 order-1 lg:order-2 animate-editorial-in">
            <Link
              href={`/blog/${article.slug}`}
              className="group relative block aspect-[16/11] w-full overflow-hidden bg-surface"
            >
              <Image
                src={article.featuredImage}
                alt={article.featuredImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.025]"
              />
            </Link>
            {article.featuredImageCaption && (
              <p className="mt-3 text-[11.5px] italic text-subtle">
                {article.featuredImageCaption}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
