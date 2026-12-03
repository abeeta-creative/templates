"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Calendar, MapPin, RotateCcw } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";

interface HeroSectionProps {
  onReplayEntrance: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onReplayEntrance }) => {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#19140f] text-[#f5efe6]"
    >
      {/* Subtle carved Meskel geometric background watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 25%, #d1ad77 1px, transparent 1px), radial-gradient(circle at 80% 75%, #d1ad77 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-16 sm:px-8 md:grid-cols-12 md:gap-10 md:py-14 lg:gap-14 lg:py-16">
        {/* Left editorial typography column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7"
        >
          <div className="inline-flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-[0.26em] uppercase text-[#d1ad77]">
            <span>{WEDDING_DATA.date.displayDate}</span>
            <span aria-hidden="true" className="text-[#b68e56]/50">
              ·
            </span>
            <span>{WEDDING_DATA.venue.city}</span>
          </div>

          <h1 className="mt-5 font-serif-display text-5xl leading-[1.03] font-normal tracking-tight text-[#f5efe6] sm:text-6xl lg:text-7xl">
            {WEDDING_DATA.couple.groom}
            <span className="my-1.5 block font-serif-display text-2xl italic text-[#d1ad77] sm:text-3xl">
              &amp;
            </span>
            {WEDDING_DATA.couple.bride}
          </h1>

          <div className="mt-6 border-l-2 border-[#b68e56]/60 pl-4">
            <p className="font-ethiopic text-lg text-[#d1ad77] sm:text-xl">
              {WEDDING_DATA.couple.amharicBlessing}
            </p>
            <p className="mt-1 text-xs tracking-[0.2em] uppercase text-[#f5efe6]/70">
              {WEDDING_DATA.couple.amharicBlessingTranslation}
            </p>
          </div>

          <p className="mt-7 font-serif-display text-2xl italic text-[#ede4d5] sm:text-3xl">
            “{WEDDING_DATA.couple.welcomeMessage}”
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#f5efe6]/78 sm:text-base">
            {WEDDING_DATA.couple.invitationBody}
          </p>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#story"
              className="inline-flex items-center gap-2.5 border border-[#d1ad77]/50 bg-[#8e5438] px-7 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#f5efe6] shadow-lg transition hover:bg-[#a16143]"
            >
              Explore the Invitation
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
            <a
              href="#rsvp"
              className="inline-flex items-center gap-2 border border-[#d1ad77]/45 bg-transparent px-6 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#f5efe6] transition hover:border-[#d1ad77] hover:bg-[#f5efe6]/5"
            >
              Confirm Attendance
            </a>
            <button
              type="button"
              onClick={onReplayEntrance}
              className="inline-flex items-center gap-2 px-3 py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#d1ad77]/90 transition hover:text-[#f5efe6]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Gojjo Entrance
            </button>
          </div>

          <div className="tibeb-rule mt-10 max-w-md opacity-70" />

          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-2 text-xs text-[#f5efe6]/72">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#d1ad77]" />
              {WEDDING_DATA.venue.shortName}
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-[#d1ad77]" />
              Kindly reply by {WEDDING_DATA.couple.rsvpDeadline}
            </span>
          </div>
        </motion.div>

        {/* Right framed portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5"
        >
          <div className="relative mx-auto max-w-[360px] lg:max-w-[400px]">
            <div
              aria-hidden="true"
              className="absolute -inset-3 border border-[#b68e56]/35"
            />
            <div className="relative overflow-hidden border border-[#b68e56]/55 bg-[#231c15] p-2 shadow-2xl">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src="/images/hero-couple.jpg"
                  alt="Dawit Bekele and Lia Tesfaye beside a timber and stone Ethiopian Gojjo pavilion"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#15110d]/85 via-[#15110d]/25 to-transparent p-5">
                  <p className="font-ethiopic text-sm text-[#d1ad77]">
                    {WEDDING_DATA.couple.amharicNames}
                  </p>
                  <p className="text-[11px] tracking-[0.22em] uppercase text-[#f5efe6]/80">
                    {WEDDING_DATA.date.ethiopianCalendarNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
