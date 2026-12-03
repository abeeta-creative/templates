"use client";

import React, { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { StorySection } from "@/components/sections/StorySection";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { DetailsSection } from "@/components/sections/DetailsSection";
import { ScheduleSection } from "@/components/sections/ScheduleSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { RsvpSection } from "@/components/sections/RsvpSection";
import { GuestbookSection } from "@/components/sections/GuestbookSection";
import { Footer } from "@/components/sections/Footer";

const GojjoScene = dynamic(
  () => import("@/components/gojjo/GojjoScene").then((m) => m.GojjoScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[100dvh] w-full items-center justify-center bg-[#120e0a] text-xs tracking-[0.26em] uppercase text-[#d1ad77]">
        Entering Gojjo Sanctuary…
      </div>
    ),
  }
);

export const WeddingExperience: React.FC = () => {
  const [showEntrance, setShowEntrance] = useState(true);
  const [entranceRunId, setEntranceRunId] = useState(0);

  const handleEntranceComplete = useCallback(() => {
    setShowEntrance(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  const handleReplayEntrance = useCallback(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
    setEntranceRunId((id) => id + 1);
    setShowEntrance(true);
  }, []);

  if (showEntrance) {
    return (
      <main className="min-h-screen bg-[#120e0a]">
        <GojjoScene key={entranceRunId} onComplete={handleEntranceComplete} />
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f0e6]">
      <Navbar onReplayEntrance={handleReplayEntrance} />
      <main>
        <HeroSection onReplayEntrance={handleReplayEntrance} />
        <StorySection />
        <CountdownSection />
        <DetailsSection />
        <ScheduleSection />
        <GallerySection />
        <RsvpSection />
        <GuestbookSection />
      </main>
      <Footer onReplayEntrance={handleReplayEntrance} />
    </div>
  );
};
