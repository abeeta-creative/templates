"use client";

import React, { useEffect, useState } from "react";
import { Clock, Sparkles } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeRemaining(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isPast: false };
}

function padTwo(n: number): string {
  return String(n).padStart(2, "0");
}

export const CountdownSection: React.FC = () => {
  const [remaining, setRemaining] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    setRemaining(getTimeRemaining(WEDDING_DATA.date.isoTarget));
    const timer = window.setInterval(() => {
      setRemaining(getTimeRemaining(WEDDING_DATA.date.isoTarget));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: remaining ? String(remaining.days) : "—" },
    { label: "Hours", value: remaining ? padTwo(remaining.hours) : "—" },
    { label: "Minutes", value: remaining ? padTwo(remaining.minutes) : "—" },
    { label: "Seconds", value: remaining ? padTwo(remaining.seconds) : "—" },
  ];

  return (
    <section
      aria-label="Wedding countdown"
      className="border-y border-[#b68e56]/25 bg-[#231c15] py-16 text-[#f5efe6] sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#d1ad77]">
          Counting the Days
        </p>
        <h2 className="mt-2 font-serif-display text-3xl font-normal text-[#f5efe6] sm:text-4xl">
          Until We Gather Under the Gojjo Roof
        </h2>

        {remaining?.isPast ? (
          <div className="mx-auto mt-8 max-w-xl border border-[#b68e56]/45 bg-[#19140f] px-8 py-8">
            <Sparkles className="mx-auto h-6 w-6 text-[#d1ad77]" />
            <p className="mt-3 font-serif-display text-3xl text-[#f5efe6]">
              Our Celebration Has Begun
            </p>
            <p className="mt-2 text-sm text-[#f5efe6]/75">
              Thank you for celebrating {WEDDING_DATA.couple.groomFirst} &amp;{" "}
              {WEDDING_DATA.couple.brideFirst} in Addis Ababa!
            </p>
          </div>
        ) : (
          <div
            className="mx-auto mt-9 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6"
            role="timer"
            aria-live="polite"
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                className="border border-[#b68e56]/35 bg-[#19140f]/85 px-4 py-6 shadow-inner"
              >
                <div className="font-serif-display text-4xl font-normal tracking-tight text-[#d1ad77] tabular-nums sm:text-5xl">
                  {unit.value}
                </div>
                <div className="mt-2 text-[11px] font-medium tracking-[0.24em] uppercase text-[#f5efe6]/70">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="mt-6 inline-flex items-center justify-center gap-2 text-xs text-[#f5efe6]/65">
          <Clock className="h-3.5 w-3.5 text-[#d1ad77]" />
          <span>
            {WEDDING_DATA.date.displayDate} · {WEDDING_DATA.date.ceremonyTime} ·{" "}
            {WEDDING_DATA.date.timezoneLabel}
          </span>
        </p>
      </div>
    </section>
  );
};
