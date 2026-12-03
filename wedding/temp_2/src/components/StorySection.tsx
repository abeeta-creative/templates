"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import { WEDDING_DATA, pickText } from "@/data/wedding";
import { useLanguage } from "@/lib/i18n";
import { CornerFiligree, EthiopianDivider } from "./EthiopianOrnament";

export function StorySection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { locale } = useLanguage();

  return (
    <section
      id="story"
      className="relative bg-[#EDE3D2]/60 py-20 sm:py-28 border-t border-[#C6A15B]/20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#5A1728]/80">
            {pickText(WEDDING_DATA.story.eyebrow, locale)}
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#35101C] sm:text-5xl">
            {pickText(WEDDING_DATA.story.title, locale)}
          </h2>
          <EthiopianDivider className="my-5" />
          <p className="text-sm sm:text-base text-[#211B1B]/75">
            {pickText(WEDDING_DATA.story.subtitle, locale)}
          </p>
        </motion.div>

        {/* Editorial Two-Column Story + Photo */}
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Narrative + Concise Milestones */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4 text-base leading-relaxed text-[#211B1B]/85">
              {WEDDING_DATA.story.narrative.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0 && locale === "en"
                      ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#5A1728]"
                      : ""
                  }
                >
                  {pickText(paragraph, locale)}
                </p>
              ))}
            </div>

            {/* Milestones */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3 pt-4 border-t border-[#C6A15B]/30">
              {WEDDING_DATA.story.milestones.map((milestone) => (
                <div
                  key={milestone.id}
                  className="rounded-2xl border border-[#C6A15B]/30 bg-[#F8F3E9] p-4 shadow-sm"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6A15B]">
                    {pickText(milestone.period, locale)}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-[#35101C]">
                    {pickText(milestone.title, locale)}
                  </h3>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#5A1728]/75">
                    <MapPin className="h-3 w-3 text-[#C6A15B]" />
                    <span>{pickText(milestone.location, locale)}</span>
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#211B1B]/75">
                    {pickText(milestone.description, locale)}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Editorial Framed Portrait */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md rounded-3xl border border-[#C6A15B]/55 bg-[#F8F3E9] p-3.5 shadow-[0_18px_50px_rgba(53,16,28,0.12)]">
              <CornerFiligree className="absolute -top-2 -left-2" rotate={0} />
              <CornerFiligree className="absolute -bottom-2 -right-2" rotate={180} />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#EDE3D2]">
                <Image
                  src={WEDDING_DATA.story.leadImage.src}
                  alt={WEDDING_DATA.story.leadImage.alt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 38vw"
                  className="object-cover"
                />
              </div>

              <p className="mt-3 text-center font-serif text-sm italic text-[#5A1728]">
                {pickText(WEDDING_DATA.story.leadImage.caption, locale)}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
