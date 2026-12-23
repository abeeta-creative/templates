"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { createPortal } from "react-dom";

export function HeaderNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Prevent background scroll when drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop navigation */}
      <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
        {siteConfig.nav.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative text-[12px] uppercase tracking-[0.14em] transition-colors py-1 whitespace-nowrap",
                isActive
                  ? "text-foreground font-medium"
                  : "text-muted hover:text-foreground"
              )}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-0 right-0 -bottom-0.5 h-px bg-accent transition-transform duration-300 origin-left",
                  isActive ? "scale-x-100" : "scale-x-0"
                )}
              />
            </Link>
          );
        })}
        <Link
          href="/blog#search"
          aria-label="Search articles"
          className="ml-1 inline-flex h-9 w-9 items-center justify-center text-muted hover:text-accent transition-colors rounded-[2px]"
        >
          <Search className="h-4 w-4 stroke-[1.6]" />
        </Link>
      </nav>

      {/* Mobile controls */}
      <div className="flex lg:hidden items-center gap-1">
        <Link
          href="/blog#search"
          aria-label="Search articles"
          className="inline-flex h-10 w-10 items-center justify-center text-foreground hover:text-accent transition-colors"
        >
          <Search className="h-[18px] w-[18px] stroke-[1.6]" />
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center text-foreground hover:text-accent transition-colors cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-5 w-5 stroke-[1.6]" />
          ) : (
            <Menu className="h-5 w-5 stroke-[1.6]" />
          )}
        </button>
      </div>



      {mobileOpen &&
  typeof document !== "undefined" &&
  createPortal(
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-x-0 top-[73px] bottom-0 z-[99999] bg-background border-t border-border overflow-y-auto lg:hidden"
    >
          <div className="editorial-container py-10 flex flex-col justify-between min-h-full">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-subtle mb-6">
                {siteConfig.issueLabel}
              </p>
              <nav aria-label="Mobile" className="flex flex-col divide-y divide-border/70">
                {siteConfig.nav.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "py-4 font-serif text-3xl tracking-tight transition-colors",
                        isActive ? "text-accent italic" : "text-foreground hover:text-accent"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-12 mt-12 border-t border-border space-y-4">
              <p className="text-sm text-muted max-w-xs leading-relaxed">
                {siteConfig.tagline}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2">
                {siteConfig.social.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs uppercase tracking-[0.12em] text-muted hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
    </div>,
    document.body
  )}
    </>
  );
}
