"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { OPENING_COPY, WEDDING_IMAGES, type Language } from "@/lib/invitation-copy";

interface SealedOpeningProps {
  lang: Language;
  onChangeLang?: (lang: Language) => void;
  onEnterInvitation: () => void;
  guestName?: string | null;
}

type OpeningPhase = "sealed" | "sealing" | "opening" | "revealing";

function EmbossedBotanicalPattern({
  patternId,
  filterId,
}: {
  patternId: string;
  filterId: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="none"
    >
      <defs>
        <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix
            type="saturate"
            values="0"
            in="noise"
            result="monoNoise"
          />
          <feComponentTransfer in="monoNoise" result="softNoise">
            <feFuncA type="linear" slope="0.065" />
          </feComponentTransfer>
        </filter>

        <pattern
          id={patternId}
          width="160"
          height="160"
          patternUnits="userSpaceOnUse"
        >
          {/* Deep espresso shadow pass */}
          <g
            transform="translate(0.9, 1)"
            fill="none"
            stroke="rgba(16, 11, 9, 0.65)"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M24 52 C34 34, 52 24, 68 18" />
            <path d="M36 37 C30 28, 34 18, 43 20 C45 28, 41 34, 36 37 Z" />
            <path d="M47 28 C52 18, 62 17, 63 25 C58 31, 51 31, 47 28 Z" />
            <path d="M42 40 C51 42, 58 49, 53 56 C46 55, 42 47, 42 40 Z" />

            <path d="M126 118 C114 96, 118 76, 134 62" />
            <path d="M121 96 C110 92, 106 82, 114 78 C122 82, 123 90, 121 96 Z" />
            <path d="M125 80 C134 74, 144 78, 141 86 C134 90, 127 86, 125 80 Z" />
            <circle cx="136" cy="58" r="5" />
            <path d="M136 48 C139 52, 139 55, 136 58 C133 55, 133 52, 136 48 Z" />
            <path d="M146 58 C142 61, 139 61, 136 58 C139 55, 142 55, 146 58 Z" />

            <path d="M32 132 C46 122, 62 126, 74 140" />
            <path d="M45 125 C43 115, 51 108, 57 115 C56 122, 50 126, 45 125 Z" />
            <path d="M61 131 C68 124, 78 126, 76 134 C70 138, 63 135, 61 131 Z" />

            <path d="M92 34 C96 28, 102 28, 106 34 C102 40, 96 40, 92 34 Z" />
            <circle cx="99" cy="34" r="1.5" />
          </g>

          {/* Subtle Warm Cream #F5EFE3 embossed highlight pass */}
          <g
            fill="none"
            stroke="rgba(245, 239, 227, 0.16)"
            strokeWidth="1.05"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M24 52 C34 34, 52 24, 68 18" />
            <path d="M36 37 C30 28, 34 18, 43 20 C45 28, 41 34, 36 37 Z" />
            <path d="M47 28 C52 18, 62 17, 63 25 C58 31, 51 31, 47 28 Z" />
            <path d="M42 40 C51 42, 58 49, 53 56 C46 55, 42 47, 42 40 Z" />

            <path d="M126 118 C114 96, 118 76, 134 62" />
            <path d="M121 96 C110 92, 106 82, 114 78 C122 82, 123 90, 121 96 Z" />
            <path d="M125 80 C134 74, 144 78, 141 86 C134 90, 127 86, 125 80 Z" />
            <circle cx="136" cy="58" r="5" />
            <path d="M136 48 C139 52, 139 55, 136 58 C133 55, 133 52, 136 48 Z" />
            <path d="M146 58 C142 61, 139 61, 136 58 C139 55, 142 55, 146 58 Z" />

            <path d="M32 132 C46 122, 62 126, 74 140" />
            <path d="M45 125 C43 115, 51 108, 57 115 C56 122, 50 126, 45 125 Z" />
            <path d="M61 131 C68 124, 78 126, 76 134 C70 138, 63 135, 61 131 Z" />

            <path d="M92 34 C96 28, 102 28, 106 34 C102 40, 96 40, 92 34 Z" />
            <circle cx="99" cy="34" r="1.5" />
          </g>
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      <rect
        width="100%"
        height="100%"
        filter={`url(#${filterId})`}
        style={{ mixBlendMode: "multiply" }}
      />
    </svg>
  );
}

function GoldWaxSeal({ isCracking }: { isCracking: boolean }) {
  const uid = useId().replace(/:/g, "");
  const rimGradId = `wax-rim-${uid}`;
  const wellGradId = `wax-well-${uid}`;
  const sheenGradId = `wax-sheen-${uid}`;

  return (
    <svg
      viewBox="0 0 160 160"
      aria-hidden="true"
      className="h-full w-full overflow-visible wax-seal-shadow"
    >
      <defs>
        {/* Champagne gold + Warm cream #F5EFE3 highlight + Deep espresso #30231D rim */}
        <radialGradient id={rimGradId} cx="33%" cy="27%" r="75%">
          <stop offset="0%" stopColor="#F5EFE3" />
          <stop offset="28%" stopColor="#DEC28E" />
          <stop offset="62%" stopColor="#C6A46A" />
          <stop offset="86%" stopColor="#7C5C2E" />
          <stop offset="100%" stopColor="#30231D" />
        </radialGradient>

        {/* Recessed stamped center well */}
        <radialGradient id={wellGradId} cx="62%" cy="66%" r="74%">
          <stop offset="0%" stopColor="#E4CA96" />
          <stop offset="46%" stopColor="#C6A46A" />
          <stop offset="84%" stopColor="#856332" />
          <stop offset="100%" stopColor="#30231D" />
        </radialGradient>

        {/* Warm cream specular highlight to deep espresso rim shading */}
        <linearGradient id={sheenGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(245, 239, 227, 0.56)" />
          <stop offset="45%" stopColor="rgba(245, 239, 227, 0)" />
          <stop offset="100%" stopColor="rgba(48, 35, 29, 0.44)" />
        </linearGradient>
      </defs>

      {/* Organic hand-poured melted wax outer perimeter */}
      <path
        d="M80 9
           C96 8, 113 13, 125 22
           C138 32, 148 47, 150 64
           C152 80, 149 97, 142 112
           C134 127, 120 140, 103 147
           C87 153, 68 152, 52 145
           C36 138, 22 126, 15 110
           C8 94, 8 76, 12 60
           C17 44, 27 29, 41 20
           C53 12, 67 10, 80 9 Z"
        fill={`url(#${rimGradId})`}
      />

      {/* Outer wax bevel highlight and deep espresso depth rim */}
      <path
        d="M80 12
           C95 11, 111 16, 122 24
           C135 34, 144 48, 146 64
           C148 79, 145 96, 139 110
           C131 124, 118 136, 102 143
           C87 149, 69 148, 54 141
           C39 135, 26 123, 19 108
           C12 93, 12 76, 16 61
           C20 46, 30 32, 43 23
           C55 15, 67 13, 80 12 Z"
        fill={`url(#${sheenGradId})`}
        stroke="rgba(245, 239, 227, 0.5)"
        strokeWidth="1.2"
      />

      {/* Outer raised stamp ridge */}
      <circle
        cx="80"
        cy="80"
        r="54"
        fill="none"
        stroke="rgba(245, 239, 227, 0.56)"
        strokeWidth="2.4"
      />
      <circle
        cx="80"
        cy="80"
        r="51.5"
        fill="none"
        stroke="rgba(48, 35, 29, 0.62)"
        strokeWidth="2"
      />

      {/* Recessed stamped wax face */}
      <circle cx="80" cy="80" r="49" fill={`url(#${wellGradId})`} />

      {/* Inner recessed shadow ring */}
      <circle
        cx="80"
        cy="80"
        r="47.5"
        fill="none"
        stroke="rgba(48, 35, 29, 0.55)"
        strokeWidth="2.2"
      />
      <circle
        cx="80"
        cy="80"
        r="42"
        fill="none"
        stroke="rgba(48, 35, 29, 0.35)"
        strokeWidth="0.9"
      />

      {/* Engraved botanical sprig behind monogram */}
      <g
        transform="translate(80, 48)"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M0 10 C0 4, 2 -2, 6 -6 M0 6 C-5 3, -7 -2, -4 -6 M0 3 C5 1, 8 -3, 6 -7"
          stroke="rgba(245, 239, 227, 0.5)"
          strokeWidth="1.2"
          transform="translate(0.6, 0.7)"
        />
        <path
          d="M0 10 C0 4, 2 -2, 6 -6 M0 6 C-5 3, -7 -2, -4 -6 M0 3 C5 1, 8 -3, 6 -7"
          stroke="#30231D"
          strokeWidth="1.2"
        />
      </g>

      {/* Engraved / debossed couple monogram: M & D */}
      <g textAnchor="middle" dominantBaseline="central">
        {/* Highlight edge (lower-right bevel light) */}
        <text
          x="80.8"
          y="85.2"
          fill="rgba(245, 239, 227, 0.66)"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "34px",
            fontWeight: 600,
            fontStyle: "italic",
            letterSpacing: "1.5px",
          }}
        >
          M&amp;D
        </text>
        {/* Deep espresso engraved stamp */}
        <text
          x="80"
          y="84.2"
          fill="#30231D"
          stroke="#1D1410"
          strokeWidth="0.45"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "34px",
            fontWeight: 600,
            fontStyle: "italic",
            letterSpacing: "1.5px",
          }}
        >
          M&amp;D
        </text>
      </g>

      {/* Subtle hairline separation shimmer when seal breaks */}
      {isCracking && (
        <circle
          cx="80"
          cy="80"
          r="59"
          fill="none"
          stroke="rgba(245, 239, 227, 0.94)"
          strokeWidth="2"
          strokeDasharray="16 10 6 12"
        />
      )}
    </svg>
  );
}

export default function SealedOpening({
  lang,
  onEnterInvitation,
}: SealedOpeningProps) {
  const [phase, setPhase] = useState<OpeningPhase>("sealed");
  const timersRef = useRef<number[]>([]);
  const shouldReduceMotion = useReducedMotion();

  const copy = OPENING_COPY[lang];
  const ethiopicClass = lang === "am" ? "font-ethiopic" : "";

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const id of timers) {
        window.clearTimeout(id);
      }
    };
  }, []);

  function scheduleStep(delay: number, fn: () => void) {
    const id = window.setTimeout(fn, delay);
    timersRef.current.push(id);
  }

  function handleBreakSeal() {
    if (phase !== "sealed") return;

    if (shouldReduceMotion) {
      setPhase("revealing");
      onEnterInvitation();
      return;
    }

    setPhase("sealing");

    scheduleStep(110, () => {
      setPhase("opening");
    });

    scheduleStep(580, () => {
      setPhase("revealing");
    });

    scheduleStep(790, () => {
      onEnterInvitation();
    });
  }

  const isFlapOpen = phase === "opening" || phase === "revealing";
  const isRevealing = phase === "revealing";
  const isSealed = phase === "sealed";

  return (
    <motion.div
      initial={
        shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }
      }
      animate={{ opacity: 1, scale: 1 }}
      exit={
        shouldReduceMotion
          ? { opacity: 0, transition: { duration: 0.2 } }
          : {
              opacity: 0,
              scale: 1.04,
              transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
            }
      }
      transition={{
        duration: shouldReduceMotion ? 0.12 : 0.24,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`fixed inset-0 z-50 min-h-dvh w-full bg-[#090909] flex items-center justify-center overflow-hidden ${
        isRevealing ? "pointer-events-none" : ""
      }`}
    >
      {/* Visible Couple Photograph Backdrop with Smooth Dark Shadow Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          initial={false}
          animate={
            isRevealing && !shouldReduceMotion
              ? { scale: 1, opacity: 1 }
              : { scale: 1.02, opacity: 1 }
          }
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={WEDDING_IMAGES.heroCouple}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_20%]"
          />
        </motion.div>

        {/* Smooth Shadow Scrim on Top of the Couple Photo */}
        <motion.div
          initial={false}
          animate={{ opacity: isRevealing ? 0.45 : 1 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 85% 80% at 50% 45%, rgba(16, 11, 9, 0.28) 0%, rgba(12, 9, 8, 0.52) 55%, rgba(9, 9, 9, 0.78) 100%)",
          }}
        />
        <motion.div
          initial={false}
          animate={{ opacity: isRevealing ? 0.35 : 1 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(9, 9, 9, 0.32) 0%, rgba(48, 35, 29, 0.18) 45%, rgba(9, 9, 9, 0.68) 100%)",
          }}
        />
      </div>

      <main
        aria-label={copy.envelopeRegionLabel}
        className="min-h-dvh w-full flex items-center justify-center pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.625rem,env(safe-area-inset-left))] pr-[max(0.625rem,env(safe-area-inset-right))] relative z-10"
      >
        {/* Physical Deep Espresso (#30231D) Envelope + Warm Cream (#F5EFE3) Border/Text + Gold Wax Seal */}
        <motion.div
          animate={
            isRevealing && !shouldReduceMotion
              ? { scale: 1.06, y: -8 }
              : { scale: 1, y: 0 }
          }
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          onClick={isSealed ? handleBreakSeal : undefined}
          className={`relative envelope-fluid-size rounded-[4px] envelope-perspective envelope-studio-shadow select-none ${
            isSealed ? "cursor-pointer" : ""
          }`}
        >
          {/* LAYER 1: Envelope Interior (Deep Espresso Liner + Inner Card) */}
          <div
            className="absolute inset-0 rounded-[4px] overflow-hidden border border-[#F5EFE3]/40"
            style={{
              background:
                "linear-gradient(180deg, #241A15 0%, #30231D 54%, #1D1410 100%)",
            }}
          >
            {/* Warm cream #F5EFE3 interior foil border */}
            <div className="absolute inset-[2.8cqw] border border-[#F5EFE3]/55 rounded-[2px] pointer-events-none" />

            {/* Inner Invitation Sheet peeking out as the flap opens */}
            <motion.div
              initial={false}
              animate={
                isRevealing
                  ? { y: "-8%", scale: 1.02 }
                  : isFlapOpen
                    ? { y: "-4%", scale: 1 }
                    : { y: "10%", scale: 0.98 }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.48,
                delay: isFlapOpen ? 0.08 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-[4.5cqw] top-[6cqw] bottom-[6cqw] rounded-[2px] espresso-paper-base border border-[#F5EFE3]/70 shadow-lg flex flex-col items-center justify-start pt-[9cqw] px-[6cqw] text-center"
            >
              <div className="w-[8cqw] h-px bg-[#F5EFE3]/70 mb-[2.8cqw]" />
              <span
                className={`text-[clamp(8px,2.5cqw,12px)] uppercase tracking-[0.5cqw] font-label text-[#F5EFE3]/85 ${ethiopicClass}`}
              >
                {copy.monogramTop}
              </span>
              <p
                className={`font-headline italic text-[clamp(16px,6.8cqw,32px)] leading-[1.2] text-[#F5EFE3] mt-[1cqw] ${ethiopicClass}`}
              >
                {copy.coupleNames}
              </p>
              <span className="text-[clamp(8px,2.7cqw,12px)] tracking-[0.3cqw] text-[#F5EFE3]/80 mt-[1.5cqw] font-label">
                {copy.dateShort}
              </span>
            </motion.div>
          </div>

          {/* LAYER 2: Lower Deep Espresso Envelope Body (Diagonal Side Folds + Embossed Pattern) */}
          <div className="absolute inset-0 rounded-[4px] overflow-hidden pointer-events-none">
            {/* Left & Right Diagonal Side Flaps + Bottom Pocket */}
            <div
              className="absolute inset-0 espresso-paper-base"
              style={{
                clipPath:
                  "polygon(0 20%, 50% 54.5%, 100% 20%, 100% 100%, 0 100%)",
              }}
            >
              <EmbossedBotanicalPattern
                patternId="espresso-body-emboss"
                filterId="espresso-body-grain"
              />

              {/* Subtle Warm Cream #F5EFE3 inner frame inside lower stationery face */}
              <div className="absolute inset-[2.6cqw] border border-[#F5EFE3]/35 rounded-[2px] pointer-events-none" />

              {/* Subtle diagonal side-fold paper edges meeting at center */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 520"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full pointer-events-none"
              >
                <defs>
                  <linearGradient
                    id="pocket-shade"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="rgba(10, 7, 5, 0.34)" />
                    <stop offset="22%" stopColor="rgba(10, 7, 5, 0.06)" />
                    <stop offset="100%" stopColor="rgba(10, 7, 5, 0.24)" />
                  </linearGradient>
                </defs>
                {/* Soft ambient fold shadow */}
                <polygon
                  points="0,104 180,283 360,104 360,520 0,520"
                  fill="url(#pocket-shade)"
                />
                {/* Left & right diagonal paper creases in Warm Cream #F5EFE3 */}
                <path
                  d="M0 105 L180 284 L360 105"
                  fill="none"
                  stroke="rgba(10, 7, 5, 0.45)"
                  strokeWidth="1.4"
                />
                <path
                  d="M0 106.5 L180 285.5 L360 106.5"
                  fill="none"
                  stroke="rgba(245, 239, 227, 0.55)"
                  strokeWidth="1.1"
                />
                {/* Lower side envelope seams */}
                <path
                  d="M0 448 L156 262 M360 448 L204 262"
                  fill="none"
                  stroke="rgba(10, 7, 5, 0.42)"
                  strokeWidth="1"
                />
                <path
                  d="M0 449.2 L156 263.2 M360 449.2 L204 263.2"
                  fill="none"
                  stroke="rgba(245, 239, 227, 0.28)"
                  strokeWidth="0.9"
                />
              </svg>

              {/* Warm Cream #F5EFE3 letterpress details at bottom of Deep Espresso card */}
              <div className="absolute inset-x-[6cqw] bottom-[6.5%] flex flex-col items-center text-center gap-[0.8cqw]">
                <div className="flex items-center gap-[2cqw] mb-[0.5cqw] opacity-85">
                  <span className="w-[5.5cqw] h-px bg-[#F5EFE3]/65" />
                  <span className="w-[1.6cqw] h-[1.6cqw] rotate-45 border border-[#F5EFE3] bg-[#F5EFE3]/25" />
                  <span className="w-[5.5cqw] h-px bg-[#F5EFE3]/65" />
                </div>
                <span
                  className={`text-[clamp(8px,2.3cqw,10.5px)] uppercase tracking-[0.55cqw] font-label espresso-letterpress opacity-90 ${ethiopicClass}`}
                >
                  {copy.monogramTop}
                </span>
                <span
                  className={`font-headline italic text-[clamp(14px,5.2cqw,26px)] leading-[1.15] tracking-wide espresso-letterpress ${ethiopicClass}`}
                >
                  {copy.coupleNames}
                </span>
                <span className="text-[clamp(7.5px,2.2cqw,10px)] uppercase tracking-[0.45cqw] font-label espresso-letterpress opacity-85">
                  {copy.dateShort}
                </span>
              </div>
            </div>
          </div>

          {/* LAYER 3: 3D Triangular Folded Top Flap + Attached Champagne-Gold Wax Seal */}
          <div
            className={`absolute inset-x-0 top-0 h-[55.5%] z-20 envelope-perspective ${
              isFlapOpen ? "" : "flap-drop-shadow"
            }`}
          >
            <motion.div
              initial={false}
              animate={
                isFlapOpen
                  ? { rotateX: 168 }
                  : phase === "sealing"
                    ? { rotateX: 3 }
                    : { rotateX: 0 }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.56,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: "top center" }}
              className="relative h-full w-full preserve-3d"
            >
              {/* Flap Front Face (Deep Espresso #30231D Paper with Warm Cream #F5EFE3 Edge Border) */}
              <div className="absolute inset-0 backface-hidden">
                <div
                  className="absolute inset-0 espresso-paper-base overflow-hidden"
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, 100% 36%, 51.8% 98.2%, 50% 100%, 48.2% 98.2%, 0 36%)",
                  }}
                >
                  <EmbossedBotanicalPattern
                    patternId="espresso-flap-emboss"
                    filterId="espresso-flap-grain"
                  />
                  {/* Warm Cream #F5EFE3 edge border on the triangular flap */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 360 288"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full pointer-events-none"
                  >
                    <path
                      d="M0 103 L180 287 L360 103"
                      fill="none"
                      stroke="rgba(245, 239, 227, 0.68)"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M0 101.5 L180 285.5 L360 101.5"
                      fill="none"
                      stroke="rgba(10, 7, 5, 0.45)"
                      strokeWidth="1"
                    />
                  </svg>
                </div>

                {/* Champagne-Gold Wax Seal positioned precisely at the flap apex */}
                <motion.button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleBreakSeal();
                  }}
                  disabled={!isSealed}
                  aria-label={copy.sealButtonLabel}
                  animate={
                    phase === "sealing"
                      ? { scale: [1, 0.92, 1.05], y: [0, 1, -5] }
                      : isFlapOpen
                        ? { scale: 0.96, opacity: 0.85 }
                        : { scale: 1, y: 0, opacity: 1 }
                  }
                  transition={{
                    duration: phase === "sealing" ? 0.12 : 0.34,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={isSealed ? { scale: 1.045 } : undefined}
                  whileTap={isSealed ? { scale: 0.94 } : undefined}
                  className={`absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-[44%] z-30 w-[28.5cqw] h-[28.5cqw] min-w-[48px] min-h-[48px] rounded-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5EFE3] disabled:cursor-default ${
                    isSealed ? "seal-affordance-glow" : ""
                  }`}
                >
                  <GoldWaxSeal isCracking={phase === "sealing"} />
                </motion.button>
              </div>

              {/* Flap Back Face (Deep Espresso #30231D Liner with Warm Cream #F5EFE3 Trim) */}
              <div
                className="absolute inset-0 backface-hidden"
                style={{ transform: "rotateX(180deg)" }}
              >
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, 100% 36%, 51.8% 98.2%, 50% 100%, 48.2% 98.2%, 0 36%)",
                    background:
                      "linear-gradient(180deg, #30231D 0%, #221814 100%)",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 360 288"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full pointer-events-none"
                  >
                    <path
                      d="M12 96 L180 274 L348 96"
                      fill="none"
                      stroke="rgba(245, 239, 227, 0.6)"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Paper-reveal warm cream & espresso luminous cross-fade into hero */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ opacity: isRevealing ? 0.85 : 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-0 z-40 rounded-[4px]"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(245, 239, 227, 0.88) 0%, rgba(48, 35, 29, 0.72) 55%, rgba(9, 9, 9, 0.9) 100%)",
            }}
          />
        </motion.div>
      </main>
    </motion.div>
  );
}
