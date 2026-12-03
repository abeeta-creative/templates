"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Clock, Heart } from "lucide-react";
import { WEDDING_DATA, pickText } from "@/data/wedding";
import { useLanguage } from "@/lib/i18n";
import { EthiopianDivider } from "./EthiopianOrnament";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasPassed: boolean;
}

function computeRemaining(targetIso: string): TimeLeft {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, hasPassed: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, hasPassed: false };
}

function formatAddisTime(): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: WEDDING_DATA.event.timezone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "";
  }
}

export function CountdownSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { locale } = useLanguage();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [addisNow, setAddisNow] = useState<string>("");

  useEffect(() => {
    const update = () => {
      setTimeLeft(computeRemaining(WEDDING_DATA.event.isoDateTimeEAT));
      setAddisNow(formatAddisTime());
    };
    const initialTimer = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 1000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, []);

  const mounted = timeLeft !== null;

  const units = useMemo(() => {
    if (!mounted || !timeLeft) {
      return [
        { label: pickText(WEDDING_DATA.countdown.days, locale), value: "--" },
        { label: pickText(WEDDING_DATA.countdown.hours, locale), value: "--" },
        { label: pickText(WEDDING_DATA.countdown.minutes, locale), value: "--" },
        { label: pickText(WEDDING_DATA.countdown.seconds, locale), value: "--" },
      ];
    }
    return [
      {
        label: pickText(WEDDING_DATA.countdown.days, locale),
        value: String(timeLeft.days).padStart(2, "0"),
      },
      {
        label: pickText(WEDDING_DATA.countdown.hours, locale),
        value: String(timeLeft.hours).padStart(2, "0"),
      },
      {
        label: pickText(WEDDING_DATA.countdown.minutes, locale),
        value: String(timeLeft.minutes).padStart(2, "0"),
      },
      {
        label: pickText(WEDDING_DATA.countdown.seconds, locale),
        value: String(timeLeft.seconds).padStart(2, "0"),
      },
    ];
  }, [mounted, timeLeft, locale]);

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-[#35101C] py-20 sm:py-24 text-[#F8F3E9]"
    >
      {/* Subtle warm radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(198,161,91,0.16) 0%, rgba(90,23,40,0.22) 45%, transparent 78%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#E0C58B]">
            {pickText(WEDDING_DATA.countdown.eyebrow, locale)}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#F8F3E9] sm:text-5xl">
            {pickText(WEDDING_DATA.event.displayDate, locale)}
          </h2>
          <p className="mt-1.5 font-serif text-base italic text-[#E0C58B]/85">
            {pickText(WEDDING_DATA.event.ethiopianCalendarNote, locale)} &middot;{" "}
            {pickText(WEDDING_DATA.event.city, locale)}
          </p>
          <EthiopianDivider className="my-6" />
        </motion.div>

        {mounted && timeLeft?.hasPassed ? (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto mt-8 max-w-xl rounded-2xl border border-[#C6A15B]/50 bg-[#5A1728]/60 px-6 py-10 shadow-xl"
          >
            <Heart className="mx-auto h-8 w-8 text-[#E0C58B]" />
            <h3 className="mt-4 font-serif text-3xl font-semibold text-[#F8F3E9]">
              {pickText(WEDDING_DATA.countdown.passedTitle, locale)}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#EDE3D2]/85">
              {pickText(WEDDING_DATA.countdown.passedBody, locale)}
            </p>
          </motion.div>
        ) : (
          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="relative rounded-2xl border border-[#C6A15B]/45 bg-[#260A13]/75 px-4 py-6 sm:py-8 shadow-[0_14px_40px_rgba(0,0,0,0.3)] backdrop-blur-sm"
              >
                <span
                  aria-live="off"
                  className="block font-serif text-4xl font-semibold tracking-tight text-[#E0C58B] sm:text-6xl tabular-nums"
                >
                  {unit.value}
                </span>
                <span className="mt-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#EDE3D2]/80">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <p className="mt-7 inline-flex items-center gap-2 text-xs tracking-[0.12em] text-[#EDE3D2]/75">
          <Clock className="h-3.5 w-3.5 text-[#C6A15B]" />
          <span>
            {pickText(WEDDING_DATA.countdown.addisTimeLabel, locale)} ({WEDDING_DATA.event.timezone})
            {addisNow
              ? ` · ${pickText(WEDDING_DATA.countdown.currentlyLabel, locale)} ${addisNow} EAT`
              : ""}
          </span>
        </p>
      </div>
    </section>
  );
}
