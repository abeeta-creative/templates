"use client";

import { useState } from "react";
import { Check, Link2, Mail, Share2 } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url: string;
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="text-[11px] uppercase tracking-[0.16em] text-subtle mr-1 flex items-center gap-1.5">
        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
        Share
      </span>
      <a
        href={`https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Share on X"
        className="inline-flex h-9 items-center border border-border bg-card px-3.5 text-[11px] uppercase tracking-[0.12em] text-foreground hover:border-foreground hover:text-accent transition-colors rounded-[2px]"
      >
        X / Twitter
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Share on LinkedIn"
        className="inline-flex h-9 items-center border border-border bg-card px-3.5 text-[11px] uppercase tracking-[0.12em] text-foreground hover:border-foreground hover:text-accent transition-colors rounded-[2px]"
      >
        LinkedIn
      </a>
      <a
        href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
        aria-label="Share via email"
        className="inline-flex h-9 items-center gap-1.5 border border-border bg-card px-3.5 text-[11px] uppercase tracking-[0.12em] text-foreground hover:border-foreground hover:text-accent transition-colors rounded-[2px]"
      >
        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
        Email
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex h-9 items-center gap-1.5 border border-border bg-card px-3.5 text-[11px] uppercase tracking-[0.12em] text-foreground hover:border-foreground hover:text-accent transition-colors rounded-[2px] cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
            Copy link
          </>
        )}
      </button>
    </div>
  );
}
