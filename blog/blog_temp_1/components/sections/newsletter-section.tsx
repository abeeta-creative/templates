"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setError("Please enter your email address.");
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="border-y border-border bg-surface/80"
    >
      <div className="editorial-container py-20 lg:py-24">
        <div className="mx-auto max-w-2xl text-center space-y-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            {siteConfig.newsletter.eyebrow}
          </p>
          <h2
            id="newsletter-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] tracking-[-0.02em] text-foreground"
          >
            {siteConfig.newsletter.heading}
          </h2>
          <p className="text-[15.5px] leading-relaxed text-muted max-w-xl mx-auto">
            {siteConfig.newsletter.description}
          </p>

          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-8 inline-flex flex-col sm:flex-row items-center gap-3 border border-border bg-card px-6 py-4 text-sm text-foreground"
            >
              <CheckCircle2 className="h-5 w-5 text-accent shrink-0" aria-hidden="true" />
              <span>{siteConfig.newsletter.successMessage}</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8 mx-auto max-w-md space-y-3"
            >
              <div className="flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <Input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder={siteConfig.newsletter.placeholder}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "newsletter-error" : undefined}
                  className="bg-card"
                />
                <Button type="submit" variant="default" className="shrink-0">
                  {siteConfig.newsletter.buttonLabel}
                </Button>
              </div>
              {error && (
                <p
                  id="newsletter-error"
                  role="alert"
                  className="text-left text-xs text-accent"
                >
                  {error}
                </p>
              )}
              <p className="text-[11px] text-subtle pt-1">
                {siteConfig.newsletter.frequencyNote}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
