import Image from "next/image";
import type { ArticleBlock } from "@/data/types";

interface ArticleBodyProps {
  blocks: ArticleBlock[];
}

export function ArticleBody({ blocks }: ArticleBodyProps) {
  const firstParagraphIndex = blocks.findIndex(
    (block) => block.type === "paragraph"
  );

  return (
    <div className="space-y-7 text-[17px] leading-[1.82] text-foreground/90 font-normal">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph": {
            const isLead = index === firstParagraphIndex;
            return (
              <p
                key={index}
                className={isLead ? "editorial-dropcap" : undefined}
              >
                {block.text}
              </p>
            );
          }

          case "heading":
            return (
              <h2
                key={index}
                className="font-serif text-3xl sm:text-[34px] leading-[1.18] tracking-[-0.015em] text-foreground pt-6 pb-1"
              >
                {block.text}
              </h2>
            );

          case "subheading":
            return (
              <h3
                key={index}
                className="font-serif text-2xl leading-[1.25] tracking-[-0.01em] text-foreground pt-4"
              >
                {block.text}
              </h3>
            );

          case "quote":
            return (
              <figure
                key={index}
                className="my-10 border-l-2 border-accent pl-6 sm:pl-8 py-1"
              >
                <blockquote className="font-serif italic text-2xl sm:text-[27px] leading-[1.35] text-foreground tracking-[-0.01em]">
                  “{block.text}”
                </blockquote>
                {block.attribution && (
                  <figcaption className="mt-3 text-xs uppercase tracking-[0.15em] text-subtle">
                    — {block.attribution}
                  </figcaption>
                )}
              </figure>
            );

          case "list": {
            const ListTag = block.style === "ordered" ? "ol" : "ul";
            return (
              <ListTag
                key={index}
                className={
                  block.style === "ordered"
                    ? "my-6 space-y-3 pl-6 list-decimal marker:text-accent marker:font-serif marker:font-medium text-foreground/90"
                    : "my-6 space-y-3 pl-6 list-disc marker:text-accent text-foreground/90"
                }
              >
                {block.items.map((item, i) => (
                  <li key={i} className="pl-1 leading-[1.7]">
                    {item}
                  </li>
                ))}
              </ListTag>
            );
          }

          case "image":
            return (
              <figure key={index} className="my-10">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 760px"
                    className="object-cover"
                  />
                </div>
                {block.caption && (
                  <figcaption className="mt-3 text-xs text-subtle italic">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case "callout":
            return (
              <aside
                key={index}
                className="my-9 border border-border bg-surface/75 px-6 py-6 sm:px-8 sm:py-7"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent mb-2">
                  {block.title}
                </p>
                <p className="text-[15.5px] leading-[1.7] text-muted">
                  {block.text}
                </p>
              </aside>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
