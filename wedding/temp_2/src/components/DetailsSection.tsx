"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Shirt,
} from "lucide-react";
import { WEDDING_DATA, pickText } from "@/data/wedding";
import { useLanguage } from "@/lib/i18n";
import { CornerFiligree, EthiopianDivider } from "./EthiopianOrnament";

export function DetailsSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { locale } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${pickText(WEDDING_DATA.event.venueName, locale)}, ${pickText(
          WEDDING_DATA.event.venueAddress,
          locale
        )}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="details"
      className="relative bg-[#F8F3E9] py-20 sm:py-28 tibeb-subtle-bg"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#5A1728]/80">
            {pickText(WEDDING_DATA.details.eyebrow, locale)}
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#35101C] sm:text-5xl">
            {pickText(WEDDING_DATA.details.title, locale)}
          </h2>
          <EthiopianDivider className="my-5" />
          <p className="text-sm sm:text-base text-[#211B1B]/75">
            {pickText(WEDDING_DATA.details.subtitle, locale)}
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {/* Card 1: Date & Time */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="relative rounded-3xl border border-[#C6A15B]/40 bg-[#EDE3D2]/55 p-8 text-center shadow-sm"
          >
            <CornerFiligree className="absolute top-3 left-3" rotate={0} />
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A15B]/60 bg-[#5A1728] text-[#E0C58B]">
              <Calendar className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-semibold text-[#35101C]">
              {pickText(WEDDING_DATA.details.dateTimeHeading, locale)}
            </h3>
            <p className="mt-3 text-base font-medium text-[#5A1728]">
              {pickText(WEDDING_DATA.event.dayOfWeek, locale)},{" "}
              {pickText(WEDDING_DATA.event.displayDate, locale)}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#211B1B]/65">
              {pickText(WEDDING_DATA.event.ethiopianCalendarNote, locale)}
            </p>
            <div className="mt-5 space-y-1.5 border-t border-[#C6A15B]/25 pt-4 text-sm text-[#211B1B]/80">
              <p className="inline-flex items-center justify-center gap-1.5">
                <Clock className="h-4 w-4 text-[#C6A15B]" />
                <span>
                  {pickText(WEDDING_DATA.details.guestArrivalLabel, locale)}{" "}
                  {pickText(WEDDING_DATA.event.arrivalTime, locale)}
                </span>
              </p>
              <p className="font-medium text-[#35101C]">
                {pickText(WEDDING_DATA.details.ceremonyBeginsLabel, locale)}{" "}
                {pickText(WEDDING_DATA.event.ceremonyTime, locale)}
              </p>
            </div>
          </motion.article>

          {/* Card 2: Venue & Location */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="relative rounded-3xl border border-[#C6A15B]/55 bg-[#5A1728] p-8 text-center text-[#F8F3E9] shadow-[0_18px_45px_rgba(53,16,28,0.18)]"
          >
            <CornerFiligree className="absolute top-3 right-3 opacity-85" rotate={90} />
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#E0C58B]/60 bg-[#35101C] text-[#E0C58B]">
              <MapPin className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-semibold text-[#F8F3E9]">
              {pickText(WEDDING_DATA.details.venueHeading, locale)}
            </h3>
            <p className="mt-3 text-base font-medium text-[#E0C58B]">
              {pickText(WEDDING_DATA.event.venueName, locale)}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#EDE3D2]/85">
              {pickText(WEDDING_DATA.event.venueAddress, locale)}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={WEDDING_DATA.event.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E0C58B]/75 bg-[#35101C] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#E0C58B] transition hover:bg-[#E0C58B] hover:text-[#35101C]"
              >
                <span>{pickText(WEDDING_DATA.details.directionsLabel, locale)}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E0C58B]/40 px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#EDE3D2] transition hover:border-[#E0C58B] hover:text-[#F8F3E9]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#E0C58B]" />
                    <span>{pickText(WEDDING_DATA.details.copiedLabel, locale)}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#E0C58B]" />
                    <span>{pickText(WEDDING_DATA.details.copyAddressLabel, locale)}</span>
                  </>
                )}
              </button>
            </div>
          </motion.article>

          {/* Card 3: Dress Code & Attire */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="relative rounded-3xl border border-[#C6A15B]/40 bg-[#EDE3D2]/55 p-8 text-center shadow-sm"
          >
            <CornerFiligree className="absolute bottom-3 right-3" rotate={180} />
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A15B]/60 bg-[#5A1728] text-[#E0C58B]">
              <Shirt className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-semibold text-[#35101C]">
              {pickText(WEDDING_DATA.details.attireHeading, locale)}
            </h3>
            <p className="mt-3 text-base font-medium text-[#5A1728]">
              {pickText(WEDDING_DATA.event.dressCode, locale)}
            </p>
            <p className="mt-4 border-t border-[#C6A15B]/25 pt-4 text-sm leading-relaxed text-[#211B1B]/75">
              {pickText(WEDDING_DATA.event.dressCodeNote, locale)}
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
