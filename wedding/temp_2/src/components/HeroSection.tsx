"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { WEDDING_DATA, pickText } from "@/data/wedding";
import { useLanguage } from "@/lib/i18n";
import { CornerFiligree, EthiopianDivider } from "./EthiopianOrnament";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { locale } = useLanguage();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#F8F3E9] tibeb-subtle-bg pt-10 pb-20 sm:pt-16 sm:pb-28"
    >
      {/* Subtle radial warm ivory glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(224,197,139,0.22) 0%, rgba(248,243,233,0.4) 55%, rgba(237,227,210,0.65) 100%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl border border-[#C6A15B]/45 bg-[#F8F3E9]/92 px-6 py-14 text-center shadow-[0_20px_60px_rgba(53,16,28,0.08)] sm:px-14 sm:py-20"
        >
          {/* Decorative corner motifs */}
          <CornerFiligree className="absolute top-4 left-4 sm:top-6 sm:left-6" rotate={0} />
          <CornerFiligree className="absolute top-4 right-4 sm:top-6 sm:right-6" rotate={90} />
          <CornerFiligree className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6" rotate={180} />
          <CornerFiligree className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6" rotate={270} />

          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.26em] text-[#5A1728]/80">
            {pickText(WEDDING_DATA.hero.eyebrow, locale)}
          </p>

          {locale === "en" && (
            <p className="mt-3 font-serif text-lg sm:text-xl text-[#C6A15B]">
              {WEDDING_DATA.couple.amharicNames}
            </p>
          )}

          <h1 className="mt-2 font-serif text-5xl font-semibold tracking-tight text-[#35101C] sm:text-7xl">
            {pickText(WEDDING_DATA.couple.groomFirst, locale)}{" "}
            <span className="font-normal italic text-[#C6A15B]">&amp;</span>{" "}
            {pickText(WEDDING_DATA.couple.brideFirst, locale)}
          </h1>

          <p className="mt-2 font-serif text-base sm:text-lg tracking-[0.12em] text-[#5A1728]/75">
            {pickText(WEDDING_DATA.couple.groomFull, locale)} &bull;{" "}
            {pickText(WEDDING_DATA.couple.brideFull, locale)}
          </p>

          <EthiopianDivider className="my-7" />

          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-x-4 gap-y-1 rounded-2xl sm:rounded-full border border-[#C6A15B]/35 bg-[#EDE3D2]/65 px-5 py-2 text-xs sm:text-sm font-medium tracking-[0.16em] uppercase text-[#35101C]">
            <span>{pickText(WEDDING_DATA.event.displayDate, locale)}</span>
            <span className="hidden sm:inline text-[#C6A15B]" aria-hidden="true">
              &diams;
            </span>
            <span>{pickText(WEDDING_DATA.event.city, locale)}</span>
          </div>

          <p className="mx-auto mt-8 max-w-xl font-serif text-2xl italic leading-snug text-[#5A1728] sm:text-3xl">
            &ldquo;{pickText(WEDDING_DATA.hero.welcomeHeadline, locale)}&rdquo;
          </p>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#211B1B]/80 sm:text-base">
            {pickText(WEDDING_DATA.hero.welcomeSubcopy, locale)}
          </p>

          {/* Bouncing Scroll Down Indicator */}
          <div className="mt-10 flex flex-col items-center justify-center">
            <a
              href="#story"
              aria-label={pickText(WEDDING_DATA.hero.scrollHint, locale)}
              className="group inline-flex flex-col items-center gap-2 text-[#5A1728] transition hover:text-[#35101C]"
            >
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5A1728]/75">
                {pickText(WEDDING_DATA.hero.scrollHint, locale)}
              </span>
              <motion.span
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, 8, 0] }
                }
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: "easeInOut",
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C6A15B]/75 bg-[#EDE3D2]/80 text-[#5A1728] shadow-[0_6px_20px_rgba(90,23,40,0.12)] transition-colors group-hover:border-[#5A1728] group-hover:bg-[#5A1728] group-hover:text-[#F8F3E9]"
              >
                <ChevronDown className="h-5 w-5" />
              </motion.span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
