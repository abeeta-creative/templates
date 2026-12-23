import Link from "next/link";
import { siteConfig } from "@/config/site";
import { HeaderNav } from "./header-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/95 backdrop-blur-sm">
      <div className="editorial-container flex h-[73px] items-center justify-between gap-6">
        <div className="flex items-center gap-5 min-w-0">
          <Link
            href="/"
            className="font-serif text-[28px] sm:text-[31px] leading-none tracking-[-0.025em] text-foreground hover:opacity-80 transition-opacity shrink-0"
          >
            {siteConfig.logoText}
            <span className="text-accent">{siteConfig.logoAccent}</span>
          </Link>
          <span className="hidden xl:inline-block h-4 w-px bg-border" aria-hidden="true" />
          <span className="hidden xl:inline-block text-[11px] uppercase tracking-[0.16em] text-subtle whitespace-nowrap">
            {siteConfig.issueLabel}
          </span>
        </div>

        <HeaderNav />
      </div>
    </header>
  );
}
