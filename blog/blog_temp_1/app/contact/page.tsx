import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/sections/contact-form";
import { NewsletterSection } from "@/components/sections/newsletter-section";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with the editorial desk at ${siteConfig.name} for story pitches, reader notes, or collaborations.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact · ${siteConfig.name}`,
    description: `Get in touch with the editorial desk at ${siteConfig.name}.`,
    url: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="editorial-container pt-14 pb-20 lg:pt-20 lg:pb-24">
        <header className="max-w-3xl space-y-5 mb-14">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            Editorial Desk
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-[-0.025em] text-foreground">
            Write to us
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-muted max-w-2xl">
            Whether you have a story pitch, a studio to recommend, a reader note,
            or a publishing collaboration in mind, our desk reads every letter
            carefully.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Contact Information Column */}
          <aside className="lg:col-span-5 lg:border-l lg:border-border lg:pl-12 space-y-10">
            <div className="space-y-6">
              <h2 className="font-serif text-2xl text-foreground">
                Direct inquiries
              </h2>

              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <Mail
                    className="h-4 w-4 text-accent mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.15em] text-subtle">
                      General &amp; Editorial
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="block text-foreground hover:text-accent transition-colors"
                    >
                      {siteConfig.contact.email}
                    </a>
                    <a
                      href={`mailto:${siteConfig.contact.pressEmail}`}
                      className="block text-muted hover:text-accent transition-colors"
                    >
                      {siteConfig.contact.pressEmail}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Phone
                    className="h-4 w-4 text-accent mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.15em] text-subtle">
                      Telephone
                    </p>
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                      className="text-foreground hover:text-accent transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <MapPin
                    className="h-4 w-4 text-accent mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.15em] text-subtle">
                      Studio Address
                    </p>
                    <p className="text-foreground leading-relaxed max-w-xs">
                      {siteConfig.contact.address}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Clock
                    className="h-4 w-4 text-accent mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.15em] text-subtle">
                      Desk Hours
                    </p>
                    <p className="text-foreground">{siteConfig.contact.hours}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="border-t border-border pt-8 space-y-4">
              <h2 className="font-serif text-2xl text-foreground">
                Follow along
              </h2>
              <ul className="space-y-2.5">
                {siteConfig.social.map((link) => (
                  <li key={link.label} className="flex items-center justify-between text-sm border-b border-border/60 pb-2.5 last:border-b-0">
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-foreground hover:text-accent transition-colors"
                    >
                      {link.label}
                    </a>
                    {link.handle && (
                      <span className="text-xs text-subtle">{link.handle}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
