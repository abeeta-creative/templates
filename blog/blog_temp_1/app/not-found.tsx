import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="editorial-container py-28 lg:py-36 text-center space-y-6">
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
        404 · Page Not Found
      </p>
      <h1 className="font-serif text-4xl sm:text-6xl leading-[1.08] tracking-[-0.025em] text-foreground">
        This page could not be found.
      </h1>
      <p className="text-base text-muted max-w-md mx-auto leading-relaxed">
        The essay or desk you are looking for may have been moved or removed.
        Return to the journal archive to keep reading.
      </p>
      <div className="pt-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 text-xs font-medium uppercase tracking-[0.15em] hover:bg-accent transition-colors rounded-[2px]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to homepage
        </Link>
      </div>
    </section>
  );
}
