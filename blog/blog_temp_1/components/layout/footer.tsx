import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface/65 mt-24">
      <div className="editorial-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5 space-y-5">
            <Link
              href="/"
              className="inline-block font-serif text-4xl leading-none tracking-[-0.025em] text-foreground"
            >
              {siteConfig.logoText}
              <span className="text-accent">{siteConfig.logoAccent}</span>
            </Link>
            <p className="text-sm leading-relaxed text-muted max-w-sm">
              {siteConfig.description}
            </p>
            <p className="text-xs uppercase tracking-[0.14em] text-subtle pt-1">
              {siteConfig.issueLabel} · Est. {siteConfig.foundedYear}
            </p>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {siteConfig.footerNav.map((group) => (
              <div key={group.heading} className="space-y-4">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-foreground">
                  {group.heading}
                </h3>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted hover:text-accent transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact / Social column */}
            <div className="col-span-2 sm:col-span-1 space-y-4">
              <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-foreground">
                Connect
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-sm text-muted hover:text-accent transition-colors break-all"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
                {siteConfig.social.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-muted hover:text-accent transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom colophon */}
        <div className="mt-14 pt-6 border-t border-border flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-subtle">
          <p>
            © {siteConfig.foundedYear}–2026 {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Reusable editorial template · Easily customized via{" "}
            <code className="text-foreground/80">config/site.ts</code>
          </p>
        </div>
      </div>
    </footer>
  );
}
