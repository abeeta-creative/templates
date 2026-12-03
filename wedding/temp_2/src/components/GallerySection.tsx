"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { WEDDING_DATA, pickText } from "@/data/wedding";
import { useLanguage } from "@/lib/i18n";
import { EthiopianDivider } from "./EthiopianOrnament";

export function GallerySection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { locale } = useLanguage();
  const photos = WEDDING_DATA.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section id="gallery" className="relative bg-[#F8F3E9] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#5A1728]/80">
            {pickText(WEDDING_DATA.gallerySection.eyebrow, locale)}
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#35101C] sm:text-5xl">
            {pickText(WEDDING_DATA.gallerySection.title, locale)}
          </h2>
          <EthiopianDivider className="my-5" />
          <p className="text-sm sm:text-base text-[#211B1B]/75">
            {pickText(WEDDING_DATA.gallerySection.subtitle, locale)}
          </p>
        </motion.div>

        {/* Responsive Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {photos.map((photo, index) => {
            const gridSpanClass =
              index === 0
                ? "lg:col-span-5 lg:row-span-2 aspect-[4/5] lg:aspect-auto lg:min-h-[540px]"
                : index === 1
                ? "lg:col-span-7 aspect-[16/10]"
                : index === 2
                ? "lg:col-span-4 aspect-[4/3]"
                : index === 3
                ? "lg:col-span-3 aspect-[4/3]"
                : "sm:col-span-2 lg:col-span-12 aspect-[16/9] lg:aspect-[21/9]";

            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                aria-label={`Open photo ${index + 1} of ${photos.length}: ${pickText(
                  photo.caption,
                  locale
                )}`}
                className={`group relative overflow-hidden rounded-2xl border border-[#C6A15B]/40 bg-[#EDE3D2] text-left shadow-sm transition-all duration-300 hover:border-[#C6A15B] hover:shadow-[0_18px_45px_rgba(53,16,28,0.16)] ${gridSpanClass}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 94vw, (max-width: 1024px) 48vw, 45vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#260912]/80 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                <div className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-[#E0C58B]/50 bg-[#1F070F]/65 text-[#E0C58B] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E0C58B]">
                    {pickText(photo.location, locale)}
                  </p>
                  <p className="mt-1 font-serif text-base sm:text-lg text-[#F8F3E9] leading-snug">
                    {pickText(photo.caption, locale)}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery photo ${activeIndex + 1} of ${photos.length}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) > 48) {
                if (delta > 0) showPrev();
                else showNext();
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#14050A]/92 p-4 sm:p-8 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#E0C58B]/40 bg-[#2C0B16]/85 text-[#F8F3E9] transition hover:border-[#E0C58B] hover:bg-[#5A1728]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#E0C58B]/40 bg-[#2C0B16]/85 text-[#F8F3E9] transition hover:border-[#E0C58B] hover:bg-[#5A1728]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#E0C58B]/40 bg-[#2C0B16]/85 text-[#F8F3E9] transition hover:border-[#E0C58B] hover:bg-[#5A1728]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] w-full max-w-4xl flex-col items-center"
            >
              <div className="relative h-[62vh] sm:h-[72vh] w-full overflow-hidden rounded-2xl border border-[#C6A15B]/45 bg-[#220810] shadow-2xl">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <div className="mt-4 text-center px-4">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#E0C58B]">
                  {pickText(activePhoto.location, locale)} &middot; {activeIndex + 1} /{" "}
                  {photos.length}
                </p>
                <p className="mt-1 font-serif text-lg sm:text-xl text-[#F8F3E9]">
                  {pickText(activePhoto.caption, locale)}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
