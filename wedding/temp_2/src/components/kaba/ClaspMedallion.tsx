"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WEDDING_DATA, pickText } from "@/data/wedding";
import { useLanguage } from "@/lib/i18n";

export type EntranceStage =
  | "intro"
  | "ready"
  | "unfolding"
  | "revealed"
  | "exiting"
  | "resetting";

interface ClaspMedallionProps {
  stage: EntranceStage;
  pointerOffset: { x: number; y: number };
  onOpen: () => void;
}

const MEDALLION_IMG = "/images/kaba/kaba-medallion.jpg";

export const ClaspMedallion: React.FC<ClaspMedallionProps> = ({
  stage,
  pointerOffset,
  onOpen,
}) => {
  const { locale } = useLanguage();
  const isVisible = stage === "intro" || stage === "ready";
  const isReady = stage === "ready";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="kaba-clasp-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.12,
            filter: "blur(6px)",
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-30 flex flex-col items-center justify-center px-6 pointer-events-none select-none"
        >
          {/* Top quiet ceremonial header emerging from darkness */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{
              opacity: isReady ? 1 : 0,
              y: isReady ? 0 : 12,
            }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-7 sm:mb-9 rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(14,4,8,0.82)_0%,rgba(14,4,8,0.52)_60%,transparent_100%)] px-6 py-3 text-center"
          >
            <p className="text-[11px] sm:text-xs tracking-[0.34em] uppercase text-[#F0D9A3] font-sans font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              {pickText(WEDDING_DATA.entrance.eyebrow, locale)}
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-wide text-[#FAF2E3] drop-shadow-[0_3px_22px_rgba(0,0,0,0.95)]">
              {pickText(WEDDING_DATA.couple.groomFirst, locale)}{" "}
              <span className="italic text-[#E0C58B]">&amp;</span>{" "}
              {pickText(WEDDING_DATA.couple.brideFirst, locale)}
            </h1>
          </motion.div>

          {/* Interactive Ethiopian Ceremonial Gold Clasp Button */}
          <motion.button
            type="button"
            onClick={isReady ? onOpen : undefined}
            disabled={!isReady}
            aria-label={pickText(WEDDING_DATA.entrance.buttonLabel, locale)}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{
              opacity: stage === "intro" ? 0.55 : 1,
              scale: 1,
              x: pointerOffset.x * 10,
              y: pointerOffset.y * 8,
            }}
            whileHover={isReady ? { scale: 1.04 } : undefined}
            whileTap={isReady ? { scale: 0.97 } : undefined}
            transition={{
              opacity: { duration: 1.2, ease: "easeOut" },
              scale: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
              x: { type: "spring", stiffness: 120, damping: 20 },
              y: { type: "spring", stiffness: 120, damping: 20 },
            }}
            className={`group relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C583] focus-visible:ring-offset-4 focus-visible:ring-offset-[#140509] rounded-full ${
              isReady
                ? "pointer-events-auto cursor-pointer"
                : "pointer-events-none cursor-default"
            }`}
          >
            {/* Ambient warm golden halo behind the clasp */}
            <span
              aria-hidden="true"
              className="absolute -inset-5 rounded-full bg-[radial-gradient(circle,rgba(229,197,131,0.28)_0%,rgba(160,110,40,0.08)_50%,transparent_72%)] transition-opacity duration-500 group-hover:opacity-100 opacity-75"
            />

            {/* Sculpted circular filigree medallion frame */}
            <span className="relative block h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 rounded-full p-[3px] bg-gradient-to-br from-[#F2DBA6] via-[#B48A3E] to-[#5E4216] shadow-[0_18px_50px_rgba(0,0,0,0.85),0_0_28px_rgba(218,176,98,0.25)] transition-shadow duration-500 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(229,197,131,0.42)]">
              <span className="relative block h-full w-full overflow-hidden rounded-full bg-[#1C070C]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={MEDALLION_IMG}
                  alt="Handcrafted Ethiopian antique gold ceremonial cloak clasp"
                  className="h-full w-full object-cover scale-[1.22] transition-transform duration-700 ease-out group-hover:scale-[1.28]"
                />
                {/* Subtle sweeping specular sheen across the clasp */}
                <motion.span
                  aria-hidden="true"
                  initial={{ x: "-130%", opacity: 0 }}
                  animate={
                    isReady
                      ? {
                          x: ["-130%", "140%"],
                          opacity: [0, 0.55, 0],
                        }
                      : { opacity: 0 }
                  }
                  transition={{
                    repeat: Infinity,
                    repeatDelay: 3.6,
                    duration: 1.7,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-[#FFF4D6]/45 to-transparent"
                />
              </span>
            </span>
          </motion.button>

          {/* Action invitation prompt */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: isReady ? 1 : 0,
              y: isReady ? 0 : 10,
            }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 sm:mt-8 flex flex-col items-center gap-3 text-center"
          >
            <button
              type="button"
              onClick={onOpen}
              disabled={!isReady}
              className={`min-h-[44px] px-7 py-2.5 border border-[#DFC07C]/55 bg-[#19060B]/75 backdrop-blur-md text-[#F7EAD0] text-xs sm:text-sm tracking-[0.22em] uppercase font-sans font-medium transition-all duration-300 hover:bg-[#3A0D18]/85 hover:border-[#F0D69A] hover:shadow-[0_0_24px_rgba(223,192,124,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C583] whitespace-nowrap shrink-0 ${
                isReady ? "pointer-events-auto cursor-pointer" : "pointer-events-none"
              }`}
            >
              {pickText(WEDDING_DATA.entrance.buttonLabel, locale)}
            </button>
            <p className="rounded-full bg-[#120408]/70 px-4 py-1.5 text-[11px] sm:text-xs text-[#F2DFB8] tracking-wider font-sans backdrop-blur-sm">
              {pickText(WEDDING_DATA.entrance.hint, locale)}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
