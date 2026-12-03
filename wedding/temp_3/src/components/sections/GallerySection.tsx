"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";

export const GallerySection: React.FC = () => {
  const photos = WEDDING_DATA.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  return (
    <section
      id="gallery"
      className="border-t border-[#b68e56]/25 bg-[#19140f] py-20 text-[#f5efe6] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#d1ad77]">
              Moments Together
            </p>
            <h2 className="mt-3 font-serif-display text-4xl font-normal tracking-tight text-[#f5efe6] sm:text-5xl">
              Couple Gallery
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#f5efe6]/70">
            Select any photograph to open the full-screen gallery with keyboard
            or swipe navigation.
          </p>
        </div>

        {/* Responsive editorial grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden border border-[#b68e56]/30 bg-[#231c15] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d1ad77] ${
                idx === 2 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
              aria-label={`Open photograph: ${photo.caption}`}
            >
              <div
                className={`relative w-full overflow-hidden ${
                  idx === 2 ? "aspect-[16/9]" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120e0a]/90 via-transparent to-transparent opacity-80 transition group-hover:opacity-95" />
                <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-[#f5efe6]/30 bg-[#15110d]/70 text-[#f5efe6] opacity-0 transition group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#d1ad77]">
                    {photo.location}
                  </p>
                  <p className="mt-1 font-serif-display text-lg text-[#f5efe6] sm:text-xl">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery photograph lightbox"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0a08]/95 p-4 backdrop-blur-md sm:p-8"
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff = e.changedTouches[0].clientX - touchStartX.current;
              if (diff > 50) showPrev();
              else if (diff < -50) showNext();
              touchStartX.current = null;
            }}
          >
            <div
              className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top bar */}
              <div className="mb-3 flex w-full items-center justify-between text-xs tracking-[0.2em] uppercase text-[#d1ad77]">
                <span>
                  {activeIndex + 1} / {photos.length} ·{" "}
                  {photos[activeIndex].location}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="inline-flex items-center gap-1.5 border border-[#f5efe6]/25 px-3 py-1.5 text-[#f5efe6] transition hover:border-[#d1ad77] hover:text-[#d1ad77]"
                >
                  <X className="h-4 w-4" />
                  Close
                </button>
              </div>

              {/* Image stage */}
              <div className="relative flex w-full items-center justify-center border border-[#b68e56]/35 bg-[#15110d]">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center border border-[#f5efe6]/25 bg-[#15110d]/75 text-[#f5efe6] transition hover:border-[#d1ad77] hover:text-[#d1ad77] sm:left-4 sm:h-11 sm:w-11"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <motion.img
                  key={photos[activeIndex].id}
                  initial={{ opacity: 0.4, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  src={photos[activeIndex].src}
                  alt={photos[activeIndex].alt}
                  className="max-h-[72vh] w-auto object-contain"
                />

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center border border-[#f5efe6]/25 bg-[#15110d]/75 text-[#f5efe6] transition hover:border-[#d1ad77] hover:text-[#d1ad77] sm:right-4 sm:h-11 sm:w-11"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Caption */}
              <p className="mt-4 text-center font-serif-display text-xl text-[#f5efe6] sm:text-2xl">
                {photos[activeIndex].caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
