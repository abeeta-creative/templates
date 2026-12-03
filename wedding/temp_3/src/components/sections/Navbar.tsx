"use client";

import React, { useState } from "react";
import { Menu, RotateCcw, X } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";

interface NavbarProps {
  onReplayEntrance: () => void;
}

const NAV_LINKS = [
  { href: "#story", label: "How We Met" },
  { href: "#details", label: "Details" },
  { href: "#schedule", label: "Schedule" },
  { href: "#gallery", label: "Gallery" },
  { href: "#guestbook", label: "Guest Wishes" },
];

export const Navbar: React.FC<NavbarProps> = ({ onReplayEntrance }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#b68e56]/25 bg-[#19140f]/95 text-[#f5efe6] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 font-serif-display text-xl tracking-[0.06em] text-[#f5efe6] transition hover:text-[#d1ad77]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#b68e56]/55 text-xs tracking-widest text-[#d1ad77]">
            D&amp;L
          </span>
          <span>
            {WEDDING_DATA.couple.groomFirst} &amp; {WEDDING_DATA.couple.brideFirst}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-[0.18em] uppercase text-[#f5efe6]/80 transition hover:text-[#d1ad77]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onReplayEntrance}
            className="inline-flex items-center gap-1.5 border border-[#f5efe6]/20 px-3.5 py-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#f5efe6]/85 transition hover:border-[#d1ad77]/60 hover:text-[#d1ad77]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay Gojjo
          </button>
          <a
            href="#rsvp"
            className="border border-[#d1ad77]/50 bg-[#8e5438] px-5 py-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#f5efe6] transition hover:bg-[#a16143]"
          >
            RSVP
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#rsvp"
            className="border border-[#d1ad77]/45 bg-[#8e5438] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#f5efe6]"
          >
            RSVP
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="p-2 text-[#f5efe6] transition hover:text-[#d1ad77]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#b68e56]/20 bg-[#19140f] px-6 py-5 lg:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-xs font-medium tracking-[0.2em] uppercase text-[#f5efe6]/85 transition hover:text-[#d1ad77]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onReplayEntrance();
                }}
                className="inline-flex w-full items-center justify-center gap-2 border border-[#b68e56]/40 px-4 py-2.5 text-xs font-medium tracking-[0.18em] uppercase text-[#d1ad77]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay Gojjo Entrance
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};
