"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Languages } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { ClaspMedallion, type EntranceStage } from "./ClaspMedallion";
import { KabaWebGLStage } from "./KabaWebGLStage";

interface KabaEntranceProps {
  isOpen: boolean;
  onComplete: () => void;
}

export function KabaEntrance({ isOpen, onComplete }: KabaEntranceProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { locale, toggleLocale } = useLanguage();
  const [stage, setStage] = useState<EntranceStage>("intro");
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const completedRef = useRef(false);
  const finishTimerRef = useRef<number | null>(null);

  // Lock body scroll while the Kaba entrance overlay is active
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (finishTimerRef.current !== null) {
        window.clearTimeout(finishTimerRef.current);
      }
    };
  }, []);

  const finishEntrance = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  const handleIntroComplete = useCallback(() => {
    setStage((prev) => (prev === "intro" ? "ready" : prev));
  }, []);

  const handleTriggerOpen = useCallback(() => {
    setStage((prev) => (prev === "ready" ? "unfolding" : prev));
  }, []);

  const handleUnfoldComplete = useCallback(() => {
    setStage((prev) => {
      if (prev !== "unfolding") return prev;
      finishTimerRef.current = window.setTimeout(() => {
        setStage("exiting");
        finishTimerRef.current = window.setTimeout(
          finishEntrance,
          prefersReducedMotion ? 220 : 520
        );
      }, prefersReducedMotion ? 450 : 900);
      return "revealed";
    });
  }, [finishEntrance, prefersReducedMotion]);

  // Keyboard accessibility: Enter/Space opens when ready
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (stage === "ready" && (e.key === "Enter" || e.key === " ")) {
        const activeTag = document.activeElement?.tagName;
        if (activeTag !== "BUTTON") {
          e.preventDefault();
          handleTriggerOpen();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, stage, handleTriggerOpen]);

  const handlePointerMove = useCallback((clientX: number, clientY: number) => {
    const nx = (clientX / window.innerWidth) * 2 - 1;
    const ny = -((clientY / window.innerHeight) * 2 - 1);
    setPointerOffset({ x: nx, y: ny });
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="kaba-entrance-root"
          role="dialog"
          aria-modal="true"
          aria-label="Ethiopian Kaba Wedding Invitation Entrance"
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === "exiting" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.25 : 0.55, ease: "easeInOut" }}
          onMouseMove={(e) => handlePointerMove(e.clientX, e.clientY)}
          onTouchMove={(e) => {
            if (e.touches[0]) {
              handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
            }
          }}
          className="fixed inset-0 z-50 overflow-hidden"
        >
          {/* Dark backdrop only while Kaba is closed */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              opacity:
                stage === "unfolding" || stage === "revealed" || stage === "exiting"
                  ? 0
                  : 1,
            }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="pointer-events-none fixed inset-0 z-10 bg-[#090406]"
          />

          {/* 3D Interactive Photorealistic Kaba Curtain Stage */}
          <KabaWebGLStage
            stage={stage}
            pointerOffset={pointerOffset}
            onIntroComplete={handleIntroComplete}
            onUnfoldComplete={handleUnfoldComplete}
            onTriggerOpen={handleTriggerOpen}
          />

          {/* Interactive Gold Clasp Medallion & Open Prompt */}
          <ClaspMedallion
            stage={stage}
            pointerOffset={pointerOffset}
            onOpen={handleTriggerOpen}
          />

          {/* Subtle Language Switcher on Entrance */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: stage === "intro" || stage === "exiting" ? 0 : 1,
            }}
            transition={{ duration: 0.5 }}
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40"
          >
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={locale === "en" ? "Switch to Amharic" : "Switch to English"}
              className="inline-flex items-center gap-2 rounded-full border border-[#DFC07C]/45 bg-[#16060A]/80 px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#F6E8CC] backdrop-blur-md transition hover:border-[#EED294]/80 hover:bg-[#3A0D18]/90 cursor-pointer"
            >
              <Languages className="h-3.5 w-3.5 text-[#DFC07C]" />
              <span>{locale === "en" ? "አማርኛ" : "English"}</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
