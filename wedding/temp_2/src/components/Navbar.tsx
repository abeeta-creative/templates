"use client";

import React, { useEffect, useState } from "react";
import { Languages, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { WEDDING_DATA, pickText } from "@/data/wedding";
import { useLanguage } from "@/lib/i18n";

export function Navbar() {
  const { locale, toggleLocale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#story", label: pickText(WEDDING_DATA.nav.story, locale) },
    { href: "#countdown", label: pickText(WEDDING_DATA.nav.countdown, locale) },
    { href: "#details", label: pickText(WEDDING_DATA.nav.details, locale) },
    { href: "#schedule", label: pickText(WEDDING_DATA.nav.schedule, locale) },
    { href: "#gallery", label: pickText(WEDDING_DATA.nav.gallery, locale) },
    { href: "#rsvp", label: pickText(WEDDING_DATA.nav.rsvp, locale) },
    { href: "#guestbook", label: pickText(WEDDING_DATA.nav.guestbook, locale) },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#F8F3E9]/92 backdrop-blur-md border-b border-[#C6A15B]/30 shadow-[0_6px_28px_rgba(53,16,28,0.06)]"
          : "bg-[#F8F3E9]/70 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Couple Monogram */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[#35101C] transition hover:opacity-85"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C6A15B]/70 bg-[#5A1728] font-serif text-sm font-semibold tracking-wider text-[#F8F3E9] shadow-sm">
            {WEDDING_DATA.couple.monogram.replace(/\s+/g, "")}
          </span>
          <span className="hidden sm:inline font-serif text-lg font-semibold tracking-wide">
            {pickText(WEDDING_DATA.couple.groomFirst, locale)} &amp;{" "}
            {pickText(WEDDING_DATA.couple.brideFirst, locale)}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-6">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs font-medium uppercase tracking-[0.14em] text-[#211B1B]/80 transition-colors hover:text-[#5A1728]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Language Toggle & Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={locale === "en" ? "Switch language to Amharic" : "Switch language to English"}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A15B]/70 bg-[#EDE3D2]/75 px-3.5 py-1.5 text-xs font-medium tracking-[0.1em] text-[#5A1728] transition hover:border-[#5A1728] hover:bg-[#5A1728] hover:text-[#F8F3E9] cursor-pointer"
          >
            <Languages className="h-3.5 w-3.5" />
            <span>{locale === "en" ? "አማርኛ" : "EN"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C6A15B]/50 text-[#35101C] transition hover:bg-[#EDE3D2] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#C6A15B]/25 bg-[#F8F3E9] lg:hidden"
          >
            <ul className="flex flex-col px-6 py-4 space-y-1">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block rounded-lg px-3 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#35101C] transition hover:bg-[#EDE3D2]/75"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
