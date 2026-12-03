"use client";

import React from "react";
import { ArrowUp, RotateCcw } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";

interface FooterProps {
  onReplayEntrance: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayEntrance }) => {
  return (
    <footer className="border-t border-[#b68e56]/30 bg-[#15110d] py-14 text-[#f5efe6]">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 text-center sm:px-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#b68e56]/55 font-serif-display text-sm tracking-[0.18em] text-[#d1ad77]">
          D&amp;L
        </div>

        <p className="mt-4 font-serif-display text-3xl text-[#f5efe6]">
          {WEDDING_DATA.couple.groomFirst} &amp; {WEDDING_DATA.couple.brideFirst}
        </p>
        <p className="mt-1 font-ethiopic text-sm text-[#d1ad77]">
          {WEDDING_DATA.couple.amharicBlessing}
        </p>
        <p className="mt-2 text-xs tracking-[0.2em] uppercase text-[#f5efe6]/65">
          {WEDDING_DATA.date.shortDate} · {WEDDING_DATA.venue.shortName} ·{" "}
          {WEDDING_DATA.venue.city}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onReplayEntrance}
            className="inline-flex items-center gap-2 border border-[#b68e56]/45 px-5 py-2.5 text-xs font-medium tracking-[0.18em] uppercase text-[#d1ad77] transition hover:border-[#d1ad77] hover:bg-[#1f1913]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay Gojjo Entrance
          </button>
          <a
            href="#top"
            className="inline-flex items-center gap-2 border border-[#f5efe6]/20 px-5 py-2.5 text-xs font-medium tracking-[0.18em] uppercase text-[#f5efe6]/80 transition hover:border-[#f5efe6]/45 hover:text-[#f5efe6]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to Top
          </a>
        </div>

        <div className="tibeb-rule mt-10 w-40 opacity-50" />
        <p className="mt-5 text-[11px] text-[#f5efe6]/45">
          Demo wedding invitation template · RSVP &amp; Guest Wishes persist
          locally in your browser.
        </p>
      </div>
    </footer>
  );
};
