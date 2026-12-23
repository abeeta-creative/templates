import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getAllArticles, getAllAuthors } from "@/lib/articles";
import { NewsletterSection } from "@/components/sections/newsletter-section";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about the editorial philosophy, mission, and writers behind ${siteConfig.name}.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About · ${siteConfig.name}`,
    description: `Learn about the editorial philosophy, mission, and writers behind ${siteConfig.name}.`,
    url: `${siteConfig.url}/about`,
    images: [
      {
        url: "/images/about-studio.jpg",
        width: 1400,
        height: 1235,
        alt: `${siteConfig.name} editorial studio table`,
      },
    ],
  },
};

const philosophyPillars = [
  {
    number: "01",
    title: "Slowness as respect",
    body: "We publish fewer pieces so each story can be visited in person, photographed honestly, and edited without rushing to match a daily news cycle.",
  },
  {
    number: "02",
    title: "Material honesty",
    body: "Whether examining a restored brick mill or a stoneware bowl, we favor work whose construction, labor, and aging remain legible.",
  },
  {
    number: "03",
    title: "Calm reading rooms",
    body: "Typography, whitespace, and pacing matter as much as prose. Our pages are built to feel quiet—free from pop-ups, blinking banners, or visual clutter.",
  },
];

export default function AboutPage() {
  const authors = getAllAuthors();
  const articles = getAllArticles();

  return (
    <>
      {/* Intro & Studio Image */}
      <section className="editorial-container pt-14 pb-20 lg:pt-20 lg:pb-24 border-b border-border">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              About {siteConfig.name} · Est. {siteConfig.foundedYear}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-[-0.025em] text-foreground">
              An independent journal for thoughtful making and quiet spaces.
            </h1>
            <p className="text-base sm:text-[17px] leading-[1.75] text-muted">
              {siteConfig.description}
            </p>
            <p className="text-base leading-[1.75] text-muted">
              What began as a seasonal PDF shared among architects and friends in
              Copenhagen has grown into a digital publication read by designers,
              makers, booksellers, and curious readers around the world.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 border-b border-foreground pb-1 text-xs font-medium uppercase tracking-[0.15em] text-foreground hover:border-accent hover:text-accent transition-colors"
              >
                Write to our editorial desk
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[5/4] w-full overflow-hidden bg-surface">
              <Image
                src="/images/about-studio.jpg"
                alt={`Inside the ${siteConfig.name} editorial studio`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-xs italic text-subtle">
              Notes, layouts, and material samples inside our Copenhagen desk.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Philosophy */}
      <section className="editorial-container py-20 lg:py-24 border-b border-border">
        <div className="max-w-2xl mb-14 space-y-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            Editorial Philosophy
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-[-0.02em] text-foreground">
            Three principles guiding every edition.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {philosophyPillars.map((pillar) => (
            <div key={pillar.number} className="space-y-4 border-t border-border pt-6">
              <span className="font-serif italic text-3xl text-accent/80 block">
                {pillar.number}
              </span>
              <h3 className="font-serif text-2xl text-foreground">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-[15px] leading-[1.72] text-muted">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Team */}
      <section id="team" className="scroll-mt-24 editorial-container py-20 lg:py-24">
        <div className="max-w-2xl mb-14 space-y-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            Masthead
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-[-0.02em] text-foreground">
            Editorial team &amp; contributors
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Our editors and photographers report from Copenhagen, London, Kyoto,
            and Gothenburg—bringing independent perspectives to each issue.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {authors.map((author) => {
            const authored = articles.filter((a) => a.authorSlug === author.slug);
            return (
              <article
                key={author.slug}
                className="grid grid-cols-1 sm:grid-cols-12 gap-6 border-t border-border pt-8"
              >
                <div className="sm:col-span-4">
                  <div className="relative aspect-square w-full overflow-hidden bg-surface">
                    <Image
                      src={author.avatar}
                      alt={`Portrait of ${author.name}, ${author.role}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 220px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <div className="sm:col-span-8 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                      {author.role}
                    </p>
                    <h3 className="font-serif text-3xl text-foreground leading-tight">
                      {author.name}
                    </h3>
                    <p className="text-xs text-subtle">{author.location}</p>
                    <p className="text-sm leading-relaxed text-muted pt-1">
                      {author.longBio}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-subtle">
                      {authored.length} published{" "}
                      {authored.length === 1 ? "essay" : "essays"}
                    </span>
                    <a
                      href={`mailto:${author.email}`}
                      className="text-foreground hover:text-accent transition-colors"
                    >
                      {author.email}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
