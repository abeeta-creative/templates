"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Compass, ExternalLink, MapPin } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";

export const DetailsSection: React.FC = () => {
  const { date, venue } = WEDDING_DATA;

  return (
    <section
      id="details"
      className="bg-[#ede4d5] py-20 text-[#231c15] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Venue architectural photograph */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <div className="border border-[#b68e56]/45 bg-[#f6f0e6] p-2.5 shadow-md">
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src="/images/gallery-gojjo.jpg"
                  alt="Entoto Gojjo Sanctuary pavilion illuminated at twilight"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-3 pb-1 text-xs text-[#5a4a3a]">
                <span>{venue.shortName}</span>
                <span className="text-[#8e5438]">Entoto Highlands · 2,850m</span>
              </div>
            </div>
          </motion.div>

          {/* Details grid */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#8e5438]">
              Celebration Details
            </p>
            <h2 className="mt-3 font-serif-display text-4xl font-normal tracking-tight text-[#231c15] sm:text-5xl">
              When &amp; Where
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5a4a3a] sm:text-base">
              We look forward to welcoming you beneath the cedar and thatched eaves
              of our sanctuary overlooking Addis Ababa.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#b68e56]/35 pt-7">
              <div className="flex items-start gap-4">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#b68e56]/40 bg-[#f6f0e6] text-[#8e5438]">
                  <Calendar className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#5a4a3a]">
                    Wedding Date
                  </h3>
                  <p className="mt-1 font-serif-display text-2xl text-[#231c15]">
                    {date.displayDate}
                  </p>
                  <p className="text-xs text-[#5a4a3a]">{date.ethiopianCalendarNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#b68e56]/40 bg-[#f6f0e6] text-[#8e5438]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#5a4a3a]">
                    Ceremony Time
                  </h3>
                  <p className="mt-1 font-serif-display text-2xl text-[#231c15]">
                    {date.ceremonyTime}
                  </p>
                  <p className="text-xs text-[#5a4a3a]">
                    Guest arrival &amp; morning coffee welcome begins at {date.arrivalTime}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#b68e56]/40 bg-[#f6f0e6] text-[#8e5438]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#5a4a3a]">
                    Venue &amp; Full Address
                  </h3>
                  <p className="mt-1 font-serif-display text-2xl text-[#231c15]">
                    {venue.name}
                  </p>
                  <p className="mt-1 text-sm text-[#5a4a3a]">{venue.fullAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#b68e56]/40 bg-[#f6f0e6] text-[#4a5c47]">
                  <Compass className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#5a4a3a]">
                    Directions &amp; Attire
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#5a4a3a]">
                    {venue.directionsNote}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#4a5c47]">
                    Attire: {venue.dressCode}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#8e5438] bg-[#8e5438] px-6 py-3 text-xs font-medium tracking-[0.2em] uppercase text-[#f5efe6] transition hover:bg-[#a16143]"
              >
                Open Directions in Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="#schedule"
                className="inline-flex items-center gap-2 border border-[#231c15]/30 px-6 py-3 text-xs font-medium tracking-[0.2em] uppercase text-[#231c15] transition hover:border-[#8e5438] hover:text-[#8e5438]"
              >
                View Day Schedule
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
