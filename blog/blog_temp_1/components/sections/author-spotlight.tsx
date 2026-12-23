import Image from "next/image";
import Link from "next/link";
import type { Author } from "@/data/types";
import { SectionHeading } from "./section-heading";

interface AuthorSpotlightProps {
  authors: Author[];
  countsByAuthor: Record<string, number>;
}

export function AuthorSpotlight({ authors, countsByAuthor }: AuthorSpotlightProps) {
  return (
    <section className="editorial-container py-20 lg:py-24">
      <SectionHeading
        eyebrow="Editorial Voices"
        title="The writers behind the journal"
        href="/about#team"
        linkLabel="Meet the team"
      />

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {authors.map((author) => {
          const count = countsByAuthor[author.slug] ?? 0;
          return (
            <article key={author.slug} className="group flex flex-col">
              <Link
                href="/about#team"
                className="relative aspect-square w-full overflow-hidden bg-surface mb-5 block"
              >
                <Image
                  src={author.avatar}
                  alt={`Portrait of ${author.name}, ${author.role}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top grayscale-[18%] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                />
              </Link>
              <p className="text-[11px] uppercase tracking-[0.16em] text-accent mb-1">
                {author.role}
              </p>
              <h3 className="font-serif text-2xl text-foreground leading-snug mb-2">
                {author.name}
              </h3>
              <p className="text-sm leading-relaxed text-muted mb-4 flex-1">
                {author.bio}
              </p>
              <p className="text-xs text-subtle pt-3 border-t border-border/70">
                {author.location} · {count} {count === 1 ? "essay" : "essays"}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
