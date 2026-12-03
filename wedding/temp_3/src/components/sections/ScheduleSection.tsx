"use client";

import React from "react";
import { motion } from "framer-motion";
import { WEDDING_DATA } from "@/data/wedding";

export const ScheduleSection: React.FC = () => {
  return (
    <section
      id="schedule"
      className="bg-[#f6f0e6] py-20 text-[#231c15] sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#8e5438]">
            Order of the Day
          </p>
          <h2 className="mt-3 font-serif-display text-4xl font-normal tracking-tight text-[#231c15] sm:text-5xl">
            Wedding Schedule
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5a4a3a] sm:text-base">
            From our morning coffee welcome to evening celebrations beneath the
            highland lanterns — here is how our day unfolds.
          </p>
        </div>

        <div className="relative mt-14">
          {/* Vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-4 w-px bg-[#b68e56]/40 sm:left-1/2 sm:-translate-x-px"
          />

          <ol className="space-y-8 sm:space-y-10">
            {WEDDING_DATA.schedule.map((event, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.li
                  key={event.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className="relative pl-12 sm:grid sm:grid-cols-2 sm:gap-10 sm:pl-0"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-4 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#8e5438] bg-[#f6f0e6] sm:left-1/2"
                  />

                  <div
                    className={
                      isLeft
                        ? "sm:col-start-1 sm:pr-4 sm:text-right"
                        : "sm:col-start-2 sm:pl-4 sm:text-left"
                    }
                  >
                    <div className="border border-[#b68e56]/35 bg-[#ede4d5]/70 p-6 shadow-sm">
                      <div
                        className={`flex flex-wrap items-baseline justify-between gap-2 ${
                          isLeft ? "sm:flex-row-reverse" : ""
                        }`}
                      >
                        <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8e5438]">
                          {event.time}
                        </span>
                        <span className="font-ethiopic text-xs text-[#4a5c47]">
                          {event.amharicTitle}
                        </span>
                      </div>
                      <h3 className="mt-2 font-serif-display text-2xl text-[#231c15]">
                        {event.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5a4a3a]">
                        {event.description}
                      </p>
                      <p className="mt-3 text-[11px] font-medium tracking-[0.16em] uppercase text-[#5a4a3a]/80">
                        {event.location}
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
};
