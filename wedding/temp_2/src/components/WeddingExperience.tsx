"use client";

import React, { useCallback, useState } from "react";
import { LanguageProvider } from "@/lib/i18n";
import { KabaEntrance } from "./kaba/KabaEntrance";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { StorySection } from "./StorySection";
import { CountdownSection } from "./CountdownSection";
import { DetailsSection } from "./DetailsSection";
import { ScheduleSection } from "./ScheduleSection";
import { GallerySection } from "./GallerySection";
import { RsvpSection } from "./RsvpSection";
import { GuestBookSection } from "./GuestBookSection";
import { Footer } from "./Footer";

export function WeddingExperience() {
  const [showEntrance, setShowEntrance] = useState(true);

  const handleEntranceComplete = useCallback(() => {
    setShowEntrance(false);
  }, []);

  return (
    <LanguageProvider>
      {showEntrance && (
        <KabaEntrance
          isOpen={showEntrance}
          onComplete={handleEntranceComplete}
        />
      )}

      <div className="flex min-h-screen flex-col">
        <div className="tibeb-band w-full" aria-hidden="true" />
        <Navbar />

        <main className="flex-1">
          <HeroSection />
          <StorySection />
          <CountdownSection />
          <DetailsSection />
          <ScheduleSection />
          <GallerySection />
          <RsvpSection />
          <GuestBookSection />
        </main>

        <Footer />
      </div>
    </LanguageProvider>
  );
}
