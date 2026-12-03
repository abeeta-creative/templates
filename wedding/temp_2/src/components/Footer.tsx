"use client";

import React from "react";
import { WEDDING_DATA, pickText } from "@/data/wedding";
import { useLanguage } from "@/lib/i18n";
import { EthiopianDivider } from "./EthiopianOrnament";

export function Footer() {
  const { locale } = useLanguage();

  return (
    <footer className="bg-[#35101C] text-[#EDE3D2]">
      <div className="tibeb-band w-full" aria-hidden="true" />

      <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A15B]/70 bg-[#5A1728] font-serif text-base font-semibold tracking-wider text-[#F8F3E9]">
          {WEDDING_DATA.couple.monogram.replace(/\s+/g, "")}
        </div>

        <h2 className="mt-4 font-serif text-3xl font-semibold text-[#F8F3E9] sm:text-4xl">
          {pickText(WEDDING_DATA.couple.groomFirst, locale)} &amp;{" "}
          {pickText(WEDDING_DATA.couple.brideFirst, locale)}
        </h2>
        <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#E0C58B]/85">
          {pickText(WEDDING_DATA.event.displayDate, locale)} &middot;{" "}
          {pickText(WEDDING_DATA.event.city, locale)}
        </p>

        <EthiopianDivider className="my-6" />

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.14em] text-[#EDE3D2]/75">
          <a href="#story" className="hover:text-[#E0C58B] transition">
            {pickText(WEDDING_DATA.nav.story, locale)}
          </a>
          <a href="#details" className="hover:text-[#E0C58B] transition">
            {pickText(WEDDING_DATA.nav.details, locale)}
          </a>
          <a href="#schedule" className="hover:text-[#E0C58B] transition">
            {pickText(WEDDING_DATA.nav.schedule, locale)}
          </a>
          <a href="#gallery" className="hover:text-[#E0C58B] transition">
            {pickText(WEDDING_DATA.nav.gallery, locale)}
          </a>
          <a href="#rsvp" className="hover:text-[#E0C58B] transition">
            {pickText(WEDDING_DATA.nav.rsvp, locale)}
          </a>
          <a href="#guestbook" className="hover:text-[#E0C58B] transition">
            {pickText(WEDDING_DATA.nav.guestbook, locale)}
          </a>
        </div>

        <p className="mt-8 text-[11px] text-[#EDE3D2]/55">
          {pickText(WEDDING_DATA.footer.tagline, locale)}
        </p>
      </div>
    </footer>
  );
}
