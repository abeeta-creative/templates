"use client";

import React from "react";
import { motion } from "framer-motion";
import { WEDDING_DATA } from "@/data/wedding";

export const StorySection: React.FC = () => {
  const { story } = WEDDING_DATA;

  return (
    <section
      id="story"
      className="bg-[#f6f0e6] py-20 text-[#231c15] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#8e5438]">
            Our Story
          </p>
          <h2 className="mt-3 font-serif-display text-4xl font-normal tracking-tight text-[#231c15] sm:text-5xl">
            {story.sectionTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5a4a3a] sm:text-base">
            {story.subtitle}
          </p>
        </div>

        {/* Editorial photo & narrative spread */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <div className="relative border border-[#b68e56]/45 bg-[#ede4d5] p-2.5 shadow-md">
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={story.storyImage}
                  alt={story.storyImageAlt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="mt-2.5 px-1 text-xs italic text-[#5a4a3a]">
                Sunday morning coffee ritual in Addis Ababa — where two paths first crossed.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-5 lg:col-span-6"
          >
            <p className="font-serif-display text-2xl leading-snug text-[#231c15] sm:text-[26px]">
              {story.leadParagraph}
            </p>
            {story.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm leading-relaxed text-[#5a4a3a] sm:text-[15px]"
              >
                {paragraph}
              </p>
            ))}
            <blockquote className="border-l-2 border-[#4a5c47] bg-[#ede4d5]/65 px-5 py-4 font-serif-display text-lg italic text-[#231c15]">
              {story.quote}
            </blockquote>
          </motion.div>
        </div>

        {/* Editorial milestone timeline */}
        <div className="mt-16 border-t border-[#b68e56]/30 pt-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {story.milestones.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="flex flex-col justify-between border border-[#b68e56]/30 bg-[#ede4d5]/55 p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif-display text-3xl text-[#8e5438]">
                      {item.year}
                    </span>
                    <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#4a5c47]">
                      {item.season}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif-display text-xl font-medium text-[#231c15]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5a4a3a] sm:text-sm">
                    {item.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#b68e56]/25 pt-3 text-[11px] tracking-[0.12em] uppercase text-[#5a4a3a]/85">
                  {item.location}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
