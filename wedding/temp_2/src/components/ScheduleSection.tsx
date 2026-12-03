"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, Heart, Sparkles, Users, Utensils } from "lucide-react";
import { WEDDING_DATA, pickText, type ScheduleItem } from "@/data/wedding";
import { useLanguage } from "@/lib/i18n";
import { EthiopianDivider } from "./EthiopianOrnament";

const ICON_MAP: Record<ScheduleItem["icon"], React.ComponentType<{ className?: string }>> = {
  users: Users,
  heart: Heart,
  camera: Camera,
  sparkles: Sparkles,
  utensils: Utensils,
};

export function ScheduleSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { locale } = useLanguage();

  return (
    <section
      id="schedule"
      className="relative bg-[#EDE3D2]/65 py-20 sm:py-28 border-y border-[#C6A15B]/25"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#5A1728]/80">
            {pickText(WEDDING_DATA.scheduleSection.eyebrow, locale)}
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#35101C] sm:text-5xl">
            {pickText(WEDDING_DATA.scheduleSection.title, locale)}
          </h2>
          <EthiopianDivider className="my-5" />
          <p className="text-sm sm:text-base text-[#211B1B]/75">
            {pickText(WEDDING_DATA.event.displayDate, locale)} &middot;{" "}
            {pickText(WEDDING_DATA.event.venueName, locale)}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Vertical Gold Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-6 w-[1.5px] bg-gradient-to-b from-[#C6A15B]/20 via-[#C6A15B] to-[#C6A15B]/20 md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-8 md:space-y-10">
            {WEDDING_DATA.schedule.map((item, index) => {
              const Icon = ICON_MAP[item.icon];
              const isLeft = index % 2 === 0;

              return (
                <motion.li
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  className="relative pl-16 md:grid md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Timeline Node Icon */}
                  <div
                    aria-hidden="true"
                    className="absolute top-5 left-0 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C6A15B] bg-[#5A1728] text-[#E0C58B] shadow-md md:left-1/2 md:-translate-x-1/2"
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Card */}
                  <div
                    className={`${
                      isLeft
                        ? "md:col-start-1 md:pr-6 md:text-right"
                        : "md:col-start-2 md:pl-6 md:text-left"
                    }`}
                  >
                    <div className="rounded-2xl border border-[#C6A15B]/35 bg-[#F8F3E9] p-6 shadow-[0_10px_30px_rgba(53,16,28,0.06)] transition hover:border-[#C6A15B]/75">
                      <span className="inline-flex items-center rounded-full border border-[#C6A15B]/45 bg-[#EDE3D2]/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#5A1728]">
                        {pickText(item.time, locale)}
                      </span>

                      <h3 className="mt-3 font-serif text-2xl font-semibold text-[#35101C]">
                        {pickText(item.title, locale)}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.12em] text-[#C6A15B]">
                        {pickText(item.subtitle, locale)}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#211B1B]/80">
                        {pickText(item.description, locale)}
                      </p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
