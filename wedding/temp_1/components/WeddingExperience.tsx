"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import type { Language } from "@/lib/invitation-copy";
import SealedOpening from "@/components/SealedOpening";
import WeddingInvitation from "@/components/WeddingInvitation";

interface WeddingExperienceProps {
  initialGuestName?: string | null;
  initialStage?: "opening" | "invitation";
  initialLang?: Language;
}

export default function WeddingExperience({
  initialGuestName = null,
  initialStage = "opening",
  initialLang = "en",
}: WeddingExperienceProps) {
  const [stage, setStage] = useState<"opening" | "invitation">(initialStage);
  const [lang, setLang] = useState<Language>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function handleEnterInvitation() {
    setStage("invitation");
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }

  function handleReplayOpening() {
    setStage("opening");
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }

  return (
    <>
      {stage === "invitation" && (
        <WeddingInvitation
          lang={lang}
          onChangeLang={setLang}
          onReplayOpening={handleReplayOpening}
          initialGuestName={initialGuestName}
        />
      )}

      <AnimatePresence>
        {stage === "opening" && (
          <SealedOpening
            key="opening"
            lang={lang}
            onChangeLang={setLang}
            onEnterInvitation={handleEnterInvitation}
            guestName={initialGuestName}
          />
        )}
      </AnimatePresence>
    </>
  );
}
