import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function AboutPreviewSection() {
  const { eyebrow, heading, body, ctaLabel, ctaHref, stats } =
    siteConfig.aboutPreview;

  return (
    <section className="editorial-container py-20 lg:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            {eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-[-0.02em] text-foreground max-w-xl">
            {heading}
          </h2>
          <p className="text-[16px] leading-[1.75] text-muted max-w-2xl">
            {body}
          </p>
          <div className="pt-2">
            <Link
              href={ctaHref}
              className="group inline-flex items-center gap-2 border-b border-foreground pb-1 text-xs font-medium uppercase tracking-[0.15em] text-foreground hover:border-accent hover:text-accent transition-colors"
            >
              {ctaLabel}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6 lg:border-l lg:border-border lg:pl-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-border/70 pb-5 last:border-b-0 last:pb-0"
            >
              <p className="font-serif text-4xl sm:text-5xl text-foreground tracking-[-0.02em] leading-none mb-2">
                {stat.value}
              </p>
              <p className="text-xs uppercase tracking-[0.14em] text-subtle">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
