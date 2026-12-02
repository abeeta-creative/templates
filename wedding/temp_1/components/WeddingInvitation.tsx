"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CalendarPlus,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Expand,
  Heart,
  RotateCcw,
  X,
} from "lucide-react";
import {
  GALLERY_ITEMS,
  INVITATION_COPY,
  WEDDING_EVENTS,
  WEDDING_IMAGES,
  downloadEventIcs,
  type Language,
} from "@/lib/invitation-copy";
import ResilientImage from "@/components/ResilientImage";

interface WeddingInvitationProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onReplayOpening: () => void;
  initialGuestName?: string | null;
}

interface CountdownTime {
  days: string;
  hours: string;
  mins: string;
  secs: string;
}

interface StoredRsvp {
  attendance: "accept" | "decline";
  fullName: string;
  note: string;
  submittedAt: string;
}

const TARGET_WEDDING_MS = new Date("2027-01-26T10:00:00+03:00").getTime();
const RSVP_STORAGE_KEY = "md-wedding-rsvp-v1";
const RSVP_EVENT_NAME = "md-rsvp-storage-change";

let clockSecond: number | null = null;

function subscribeClock(callback: () => void) {
  clockSecond = Math.floor(Date.now() / 1000);
  if (clockSecond * 1000 >= TARGET_WEDDING_MS) {
    return () => {};
  }
  const timer = window.setInterval(() => {
    clockSecond = Math.floor(Date.now() / 1000);
    callback();
    if (clockSecond * 1000 >= TARGET_WEDDING_MS) {
      window.clearInterval(timer);
    }
  }, 1000);
  return () => window.clearInterval(timer);
}

function getClockSnapshot(): number | null {
  if (clockSecond === null && typeof window !== "undefined") {
    clockSecond = Math.floor(Date.now() / 1000);
  }
  return clockSecond;
}

function getClockServerSnapshot(): number | null {
  return null;
}

function computeCountdown(nowSeconds: number | null): CountdownTime {
  if (nowSeconds === null) {
    return { days: "--", hours: "--", mins: "--", secs: "--" };
  }
  const diff = Math.max(0, TARGET_WEDDING_MS - nowSeconds * 1000);
  const days = String(Math.floor(diff / 86400000));
  const hours = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
  const mins = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
  const secs = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  return { days, hours, mins, secs };
}

function subscribeRsvpStore(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(RSVP_EVENT_NAME, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(RSVP_EVENT_NAME, callback);
  };
}

function getRsvpSnapshot(): string | null {
  try {
    return window.localStorage.getItem(RSVP_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getRsvpServerSnapshot(): string | null {
  return null;
}

function parseStoredRsvp(raw: string | null): StoredRsvp | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "fullName" in parsed &&
      "attendance" in parsed &&
      typeof parsed.fullName === "string" &&
      parsed.fullName.trim().length > 0 &&
      (parsed.attendance === "accept" || parsed.attendance === "decline")
    ) {
      return {
        attendance: parsed.attendance,
        fullName: parsed.fullName,
        note:
          "note" in parsed && typeof parsed.note === "string"
            ? parsed.note
            : "",
        submittedAt:
          "submittedAt" in parsed && typeof parsed.submittedAt === "string"
            ? parsed.submittedAt
            : "",
      };
    }
  } catch {
    return null;
  }
  return null;
}

export default function WeddingInvitation({
  lang,
  onChangeLang,
  onReplayOpening,
  initialGuestName,
}: WeddingInvitationProps) {
  const shouldReduceMotion = useReducedMotion();
  const copy = INVITATION_COPY[lang];
  const isAm = lang === "am";
  const ethiopicClass = isAm ? "font-ethiopic" : "";

  const nowSeconds = useSyncExternalStore(
    subscribeClock,
    getClockSnapshot,
    getClockServerSnapshot
  );
  const countdown = computeCountdown(nowSeconds);

  const storedRsvpRaw = useSyncExternalStore(
    subscribeRsvpStore,
    getRsvpSnapshot,
    getRsvpServerSnapshot
  );
  const storedRsvp = parseStoredRsvp(storedRsvpRaw);

  const [isEditingRsvp, setIsEditingRsvp] = useState(false);
  const [attendance, setAttendance] = useState<"accept" | "decline">("accept");
  const [fullName, setFullName] = useState(initialGuestName ?? "");
  const [note, setNote] = useState("");
  const [rsvpError, setRsvpError] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxDialogRef = useRef<HTMLDivElement | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isLightboxOpen = lightboxIndex !== null;
  const submittedRsvp = !isEditingRsvp ? storedRsvp : null;

  // Body scroll lock, focus restoration, and keyboard navigation for Lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lightboxCloseRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      } else if (e.key === "Tab" && lightboxDialogRef.current) {
        const focusable = lightboxDialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isLightboxOpen]);

  function handleSubmitRsvp(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = fullName.trim();
    if (!trimmedName) {
      setRsvpError(
        isAm ? "እባክዎ ሙሉ ስምዎን ያስገቡ" : "Please enter your full name."
      );
      return;
    }
    setRsvpError("");
    const record: StoredRsvp = {
      attendance,
      fullName: trimmedName,
      note: note.trim(),
      submittedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(record));
      window.dispatchEvent(new Event(RSVP_EVENT_NAME));
    } catch {
      // Ignore storage write errors
    }
    setIsEditingRsvp(false);
  }

  function handleEditRsvp() {
    if (storedRsvp) {
      setAttendance(storedRsvp.attendance);
      setFullName(storedRsvp.fullName);
      setNote(storedRsvp.note || "");
    }
    setIsEditingRsvp(true);
  }

  const activeLightboxItem =
    lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
      className="min-h-screen bg-surface text-on-surface"
    >
      {/* Top Bar: Clean 3-Zone Editorial Header */}
      <header className="fixed top-0 inset-x-0 z-40 bg-midnight/90 backdrop-blur-sm border-b border-outline-variant/40">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-3 md:py-4 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#hero"
            className="font-headline text-2xl md:text-[30px] md:leading-[38px] text-primary tracking-widest whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            M &amp; D
          </a>

          {/* Zone 2: Single-Line Navigation Links (Desktop) */}
          <nav
            aria-label={copy.navLabel}
            className="hidden md:flex items-center gap-8"
          >
            <a
              href="#welcome"
              className={`text-sm font-label font-bold tracking-[0.8px] text-on-surface hover:text-primary transition-colors duration-200 whitespace-nowrap shrink-0 ${ethiopicClass}`}
            >
              {copy.navWelcome}
            </a>
            <a
              href="#story"
              className={`text-sm font-label font-bold tracking-[0.8px] text-on-surface-variant hover:text-primary transition-colors duration-200 whitespace-nowrap shrink-0 ${ethiopicClass}`}
            >
              {copy.navStory}
            </a>
            <a
              href="#events"
              className={`text-sm font-label font-bold tracking-[0.8px] text-on-surface-variant hover:text-primary transition-colors duration-200 whitespace-nowrap shrink-0 ${ethiopicClass}`}
            >
              {copy.navEvents}
            </a>
            <a
              href="#venue"
              className={`text-sm font-label font-bold tracking-[0.8px] text-on-surface-variant hover:text-primary transition-colors duration-200 whitespace-nowrap shrink-0 ${ethiopicClass}`}
            >
              {copy.navVenue}
            </a>
            <a
              href="#rsvp"
              className={`text-sm font-label font-bold tracking-[0.8px] text-on-surface-variant hover:text-primary transition-colors duration-200 whitespace-nowrap shrink-0 ${ethiopicClass}`}
            >
              {copy.navRsvp}
            </a>
          </nav>

          {/* Zone 3: Bilingual Language Switcher */}
          <div
            role="tablist"
            aria-label={copy.langSwitcherLabel}
            className="inline-flex items-center p-1 rounded-full bg-surface-container border border-outline-variant gap-1 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isAm}
              onClick={() => onChangeLang("en")}
              className={`px-3 md:px-4 py-1 md:py-1.5 rounded-full font-label text-xs font-bold tracking-[1.2px] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                !isAm
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <span className="md:hidden">EN</span>
              <span className="hidden md:inline">English</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isAm}
              onClick={() => onChangeLang("am")}
              className={`px-3 md:px-4 py-1 md:py-1.5 rounded-full font-label text-xs font-bold font-ethiopic transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                isAm
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <span className="md:hidden">አማ</span>
              <span className="hidden md:inline">አማርኛ</span>
            </button>
          </div>
        </div>
      </header>

      <main className="min-h-screen">
        {/* 2. FULL-SCREEN EDGE-TO-EDGE COUPLE PHOTOGRAPHY HERO */}
        <section
          id="hero"
          className="relative min-h-screen flex flex-col justify-end overflow-hidden"
        >
          <ResilientImage
            src={WEDDING_IMAGES.heroCouple}
            alt={copy.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/85 to-transparent" />

          <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8 pb-8 md:pb-[72px] pt-[72px] flex flex-col items-center text-center gap-2 md:gap-4">
            <motion.p
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.8,
                delay: shouldReduceMotion ? 0 : 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`text-xs font-bold uppercase text-primary font-label tracking-widest ${ethiopicClass}`}
            >
              {copy.together}
            </motion.p>

            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.8,
                delay: shouldReduceMotion ? 0 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col items-center"
            >
              {/* Mobile stacked headline matching Cinematic_Luxury_Invitation__Mobile_.html */}
              <h1
                className={`md:hidden font-display text-[36px] leading-[40px] font-medium text-on-surface tracking-tight flex flex-col items-center ${ethiopicClass}`}
              >
                <span>{copy.brideName}</span>
                <span className="font-headline italic text-2xl text-primary my-0.5">
                  &amp;
                </span>
                <span>{copy.groomName}</span>
              </h1>
              {/* Desktop single-line headline matching Cinematic_Luxury_Invitation__Desktop_.html */}
              <h1
                className={`hidden md:block font-display text-[72px] leading-[76px] font-medium text-on-surface tracking-[-0.5px] text-balance ${ethiopicClass}`}
              >
                {copy.coupleTitle}
              </h1>
            </motion.div>

            <motion.p
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.8,
                delay: shouldReduceMotion ? 0 : 0.44,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`text-xs font-bold uppercase text-on-surface-variant font-label tracking-[1.2px] pt-1 md:pt-0 ${ethiopicClass}`}
            >
              {copy.inviteLine}
            </motion.p>

            <motion.p
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.8,
                delay: shouldReduceMotion ? 0 : 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-base md:text-2xl font-bold md:font-medium md:font-title text-on-surface pb-3 md:pb-0"
            >
              <span className="md:hidden">{copy.heroDateMobile}</span>
              <span className="hidden md:inline">{copy.heroDateDesktop}</span>
            </motion.p>

            <a
              href="#welcome"
              aria-label={copy.scrollWelcomeLabel}
              className="md:hidden text-primary p-2 hover:text-ivory transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <ChevronDown className="w-7 h-7" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* 3. WELCOME MESSAGE — FULL-BLEED EDITORIAL PORTRAIT */}
        <section
          id="welcome"
          className="scroll-mt-16 md:scroll-mt-20 relative py-[72px] overflow-hidden border-t border-outline-variant"
        >
          <ResilientImage
            src={WEDDING_IMAGES.welcomeCloseup}
            alt={copy.welcomeAlt}
            fill
            sizes="100vw"
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-midnight via-midnight/65 to-midnight" />

          <div className="relative z-10 max-w-3xl mx-auto px-8 py-8 md:py-[72px] flex flex-col items-center text-center gap-4 md:gap-6">
            <span className="h-8 md:h-12 w-px bg-primary" aria-hidden="true" />
            <p
              className={`font-headline italic text-2xl leading-relaxed md:text-[44px] md:leading-[52px] md:font-semibold text-on-surface text-balance ${ethiopicClass}`}
            >
              {copy.welcomeMsg}
            </p>
            <span
              className={`text-xs font-bold uppercase text-primary font-label tracking-[1.2px] ${ethiopicClass}`}
            >
              {copy.welcomeCity}
            </span>
          </div>
        </section>

        {/* 5A. OUR STORY */}
        <section
          id="story"
          className="scroll-mt-16 md:scroll-mt-20 max-w-6xl mx-auto px-6 md:px-8 py-8 md:py-[72px] border-t border-outline-variant"
        >
          {/* Mobile Header */}
          <div className="flex flex-col gap-1 mb-6 lg:hidden">
            <span
              className={`text-xs font-bold uppercase text-primary font-label tracking-[1.2px] ${ethiopicClass}`}
            >
              {copy.storyEyebrow}
            </span>
            <h2
              className={`font-headline text-[28px] leading-[34px] font-semibold text-on-surface ${ethiopicClass}`}
            >
              {copy.storyTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 relative rounded-sm overflow-hidden aspect-[4/3] border border-outline-variant">
              <ResilientImage
                src={WEDDING_IMAGES.storyCoffee}
                alt={copy.storyAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/85 lg:via-transparent to-transparent lg:from-midnight/70" />
              {/* Mobile Overlay Copy */}
              <div className="lg:hidden absolute bottom-0 inset-x-0 p-4 flex flex-col gap-1">
                <span className="text-xs font-bold uppercase text-primary font-label tracking-[1.2px]">
                  {copy.storyYears}
                </span>
                <p
                  className={`text-base text-on-surface text-pretty ${ethiopicClass}`}
                >
                  {copy.storyBodyMobile}
                </p>
              </div>
            </div>

            {/* Desktop Side Copy */}
            <div className="hidden lg:flex lg:col-span-5 flex-col gap-4">
              <span
                className={`text-xs font-bold uppercase text-primary font-label tracking-[1.2px] ${ethiopicClass}`}
              >
                {copy.storyEyebrow}
              </span>
              <h2
                className={`font-headline text-[44px] leading-[52px] font-semibold text-on-surface text-balance ${ethiopicClass}`}
              >
                {copy.storyTitle}
              </h2>
              <p
                className={`text-lg leading-7 text-on-surface-variant text-pretty ${ethiopicClass}`}
              >
                {copy.storyBodyDesktop}
              </p>
            </div>
          </div>
        </section>

        {/* 5B. WEDDING DETAILS */}
        <section
          id="events"
          className="scroll-mt-16 md:scroll-mt-20 bg-surface-container-low border-y border-outline-variant py-8 md:py-[72px]"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col gap-6 md:gap-8">
            <div className="flex flex-col md:items-center md:text-center gap-1">
              <span
                className={`text-xs font-bold uppercase text-primary font-label tracking-[1.2px] ${ethiopicClass}`}
              >
                {copy.eventsEyebrow}
              </span>
              <h2
                className={`font-headline text-[28px] leading-[34px] md:text-[44px] md:leading-[52px] font-semibold text-on-surface text-balance ${ethiopicClass}`}
              >
                {copy.eventsTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
              {WEDDING_EVENTS.map((ev) => (
                <article
                  key={ev.id}
                  className="h-full bg-surface-container border border-outline-variant rounded-sm p-6 md:p-8 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <span
                      className={`text-xs font-bold uppercase text-primary font-label tracking-[1.2px] ${ethiopicClass}`}
                    >
                      {ev.tag[lang]}
                    </span>
                    <h3
                      className={`font-title text-2xl font-medium text-on-surface ${ethiopicClass}`}
                    >
                      {ev.title[lang]}
                    </h3>
                    <p className="text-sm text-on-surface-variant">
                      {ev.dateLabel}
                    </p>
                    <p className="text-sm text-primary tabular-nums">
                      {ev.timeLabel}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-outline-variant flex flex-col gap-3">
                    <p
                      className={`text-base text-on-surface-variant ${ethiopicClass}`}
                    >
                      {ev.location[lang]}
                    </p>
                    <button
                      type="button"
                      onClick={() => downloadEventIcs(ev, lang)}
                      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[1px] text-primary hover:text-ivory transition-colors duration-200 cursor-pointer self-start py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${ethiopicClass}`}
                    >
                      <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                      <span>{copy.saveDate}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5C. VENUE — FULL-BLEED WITH GRADIENT */}
        <section
          id="venue"
          className="scroll-mt-16 md:scroll-mt-20 relative py-[72px] overflow-hidden border-t border-outline-variant"
        >
          <ResilientImage
            src={WEDDING_IMAGES.venuePavilion}
            alt={copy.venueAlt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/90 to-midnight/55 lg:bg-gradient-to-r lg:from-midnight lg:via-midnight/80 lg:to-midnight/30" />

          <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 pt-12 md:py-8 grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span
                className={`text-xs font-bold uppercase text-primary font-label tracking-[1.2px] ${ethiopicClass}`}
              >
                {copy.venueEyebrow}
              </span>
              <h2
                className={`font-headline text-[28px] leading-[34px] md:text-[44px] md:leading-[52px] font-semibold text-on-surface ${ethiopicClass}`}
              >
                {copy.venueName}
              </h2>
              <p
                className={`text-base md:text-lg md:leading-7 text-on-surface-variant ${ethiopicClass}`}
              >
                {copy.venueDesc}
              </p>
              <div className="pt-1">
                <a
                  href="https://maps.google.com/?q=Bole+Medhanialem+Addis+Ababa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-full border border-primary text-primary font-label hover:bg-primary hover:text-on-primary transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span
                    className={`text-sm font-bold tracking-[0.8px] ${ethiopicClass}`}
                  >
                    {copy.directionsBtn}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 5D MOBILE GALLERY (matches Cinematic_Luxury_Invitation__Mobile_.html) */}
        <section
          id="gallery"
          className="md:hidden px-6 py-8 border-t border-outline-variant flex flex-col gap-4"
        >
          <span
            className={`text-xs font-bold uppercase text-primary font-label tracking-[1.2px] ${ethiopicClass}`}
          >
            {copy.galleryEyebrow}
          </span>
          <div className="grid grid-cols-2 gap-2">
            {GALLERY_ITEMS.slice(0, 2).map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={item.alt[lang]}
                className="relative aspect-[3/4] rounded-sm overflow-hidden border border-outline-variant cursor-pointer group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <ResilientImage
                  src={item.src}
                  alt={item.alt[lang]}
                  fill
                  sizes="45vw"
                  className={`object-cover transition-transform duration-300 group-hover:scale-105 ${
                    item.objectPosition === "top"
                      ? "object-top"
                      : "object-center"
                  }`}
                />
              </button>
            ))}
          </div>
        </section>

        {/* 5E MOBILE COUNTDOWN BANNER */}
        <section className="md:hidden px-6 py-8 bg-surface-container border-y border-outline-variant text-center flex flex-col gap-4">
          <span
            className={`text-xs font-bold uppercase text-primary font-label tracking-[1.2px] ${ethiopicClass}`}
          >
            {copy.countdownEyebrow}
          </span>
          <div className="grid grid-cols-4 gap-2">
            <div className="flex flex-col">
              <span className="font-headline text-[28px] leading-[34px] font-semibold text-on-surface tabular-nums">
                {countdown.days}
              </span>
              <span
                className={`text-xs font-bold uppercase text-on-surface-variant font-label tracking-[1.2px] ${ethiopicClass}`}
              >
                {copy.days}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-[28px] leading-[34px] font-semibold text-on-surface tabular-nums">
                {countdown.hours}
              </span>
              <span
                className={`text-xs font-bold uppercase text-on-surface-variant font-label tracking-[1.2px] ${ethiopicClass}`}
              >
                {copy.hours}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-[28px] leading-[34px] font-semibold text-on-surface tabular-nums">
                {countdown.mins}
              </span>
              <span
                className={`text-xs font-bold uppercase text-on-surface-variant font-label tracking-[1.2px] ${ethiopicClass}`}
              >
                {copy.mins}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-[28px] leading-[34px] font-semibold text-on-surface tabular-nums">
                {countdown.secs}
              </span>
              <span
                className={`text-xs font-bold uppercase text-on-surface-variant font-label tracking-[1.2px] ${ethiopicClass}`}
              >
                {copy.secs}
              </span>
            </div>
          </div>
        </section>

        {/* 5D & 5F. DESKTOP COUNTDOWN + DARK LUXURY RSVP */}
        <section
          id="rsvp"
          className="scroll-mt-16 md:scroll-mt-20 max-w-6xl mx-auto px-6 md:px-8 py-8 md:py-[72px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center md:border-t md:border-outline-variant"
        >
          {/* Desktop Countdown + Interactive Portrait Showcase */}
          <div className="hidden md:flex lg:col-span-5 flex-col gap-6">
            <span
              className={`text-xs font-bold uppercase text-primary font-label tracking-[1.2px] ${ethiopicClass}`}
            >
              {copy.countdownEyebrow}
            </span>
            <div className="grid grid-cols-4 gap-4 text-center bg-surface-container border border-outline-variant rounded-sm p-6">
              <div className="flex flex-col">
                <span className="font-headline text-[44px] leading-[52px] font-semibold text-primary tabular-nums">
                  {countdown.days}
                </span>
                <span
                  className={`text-xs font-bold uppercase text-on-surface-variant font-label tracking-[1.2px] ${ethiopicClass}`}
                >
                  {copy.days}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-[44px] leading-[52px] font-semibold text-primary tabular-nums">
                  {countdown.hours}
                </span>
                <span
                  className={`text-xs font-bold uppercase text-on-surface-variant font-label tracking-[1.2px] ${ethiopicClass}`}
                >
                  {copy.hours}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-[44px] leading-[52px] font-semibold text-primary tabular-nums">
                  {countdown.mins}
                </span>
                <span
                  className={`text-xs font-bold uppercase text-on-surface-variant font-label tracking-[1.2px] ${ethiopicClass}`}
                >
                  {copy.mins}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-[44px] leading-[52px] font-semibold text-primary tabular-nums">
                  {countdown.secs}
                </span>
                <span
                  className={`text-xs font-bold uppercase text-on-surface-variant font-label tracking-[1.2px] ${ethiopicClass}`}
                >
                  {copy.secs}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(1)}
              aria-label={copy.viewGalleryBtn}
              className="relative aspect-[3/4] rounded-sm overflow-hidden border border-outline-variant cursor-pointer group text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <ResilientImage
                src={WEDDING_IMAGES.galleryTibeb}
                alt={copy.tibebAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                <span
                  className={`text-xs font-bold uppercase tracking-[1.2px] text-primary ${ethiopicClass}`}
                >
                  {copy.viewGalleryBtn}
                </span>
                <Expand className="w-4 h-4 text-primary" aria-hidden="true" />
              </div>
            </button>
          </div>

          {/* RSVP Form / Confirmation */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span
                className={`text-xs font-bold uppercase text-primary font-label tracking-[1.2px] ${ethiopicClass}`}
              >
                {copy.rsvpEyebrow}
              </span>
              <h2
                className={`font-headline text-[28px] leading-[34px] md:text-[44px] md:leading-[52px] font-semibold text-on-surface ${ethiopicClass}`}
              >
                {copy.rsvpTitle}
              </h2>
            </div>

            {!submittedRsvp ? (
              <form
                onSubmit={handleSubmitRsvp}
                noValidate
                className="bg-surface-container border border-outline-variant rounded-sm p-6 md:p-8 flex flex-col gap-4"
              >
                <div className="grid grid-cols-2 gap-2 md:gap-4">
                  <label className="cursor-pointer">
                    <input
                      type="radio"
                      name="attendance"
                      value="accept"
                      checked={attendance === "accept"}
                      onChange={() => setAttendance("accept")}
                      className="sr-only peer"
                    />
                    <div className="p-2.5 md:p-3 rounded-sm border border-outline-variant text-center transition-colors duration-200 peer-checked:border-primary peer-checked:bg-burgundy peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary">
                      <span
                        className={`text-xs sm:text-sm font-label font-bold tracking-[0.8px] text-on-surface ${ethiopicClass}`}
                      >
                        {copy.acceptOpt}
                      </span>
                    </div>
                  </label>
                  <label className="cursor-pointer">
                    <input
                      type="radio"
                      name="attendance"
                      value="decline"
                      checked={attendance === "decline"}
                      onChange={() => setAttendance("decline")}
                      className="sr-only peer"
                    />
                    <div className="p-2.5 md:p-3 rounded-sm border border-outline-variant text-center transition-colors duration-200 peer-checked:border-primary peer-checked:bg-burgundy peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary">
                      <span
                        className={`text-xs sm:text-sm font-label font-bold tracking-[0.8px] text-on-surface ${ethiopicClass}`}
                      >
                        {copy.declineOpt}
                      </span>
                    </div>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span
                    className={`text-sm font-label font-bold tracking-[0.8px] text-on-surface ${ethiopicClass}`}
                  >
                    {copy.nameLabel}
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    aria-invalid={Boolean(rsvpError)}
                    aria-describedby={rsvpError ? "rsvp-name-error" : undefined}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (rsvpError) setRsvpError("");
                    }}
                    placeholder={copy.namePlaceholder}
                    className={`w-full rounded-sm border border-outline-variant bg-surface px-4 py-2.5 text-base text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary ${ethiopicClass}`}
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span
                    className={`text-sm font-label font-bold tracking-[0.8px] text-on-surface ${ethiopicClass}`}
                  >
                    {copy.msgLabel}
                  </span>
                  <textarea
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={copy.msgPlaceholder}
                    className={`w-full rounded-sm border border-outline-variant bg-surface px-4 py-2.5 text-base text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary ${ethiopicClass}`}
                  />
                </label>

                {rsvpError && (
                  <p
                    id="rsvp-name-error"
                    role="alert"
                    className={`text-sm text-[#FFB4AB] ${ethiopicClass}`}
                  >
                    {rsvpError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-on-primary font-label hover:bg-ivory transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span
                    className={`text-sm font-bold tracking-[0.8px] ${ethiopicClass}`}
                  >
                    {copy.submitRsvp}
                  </span>
                </button>
              </form>
            ) : (
              <motion.div
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
                className="bg-surface-container border border-primary rounded-sm p-8 text-center flex flex-col items-center gap-4"
              >
                <Heart
                  className="w-10 h-10 text-primary fill-primary/20"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <span
                    className={`text-xs font-bold uppercase tracking-[1.2px] text-primary font-label ${ethiopicClass}`}
                  >
                    {submittedRsvp.fullName} ·{" "}
                    {submittedRsvp.attendance === "accept"
                      ? copy.acceptOpt
                      : copy.declineOpt}
                  </span>
                  <h3
                    className={`font-headline text-[30px] leading-[38px] font-medium text-on-surface text-balance ${ethiopicClass}`}
                  >
                    {submittedRsvp.attendance === "accept"
                      ? copy.rsvpDoneAccept
                      : copy.rsvpDoneDecline}
                  </h3>
                </div>
                {submittedRsvp.note && (
                  <p className="text-sm italic text-on-surface-variant max-w-md">
                    “{submittedRsvp.note}”
                  </p>
                )}
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                  {submittedRsvp.attendance === "accept" && (
                    <button
                      type="button"
                      onClick={() => downloadEventIcs(WEDDING_EVENTS[0], lang)}
                      className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-primary text-primary text-xs font-bold uppercase tracking-[1px] hover:bg-primary hover:text-on-primary transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${ethiopicClass}`}
                    >
                      <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                      <span>{copy.saveDate}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleEditRsvp}
                    className={`text-sm text-on-surface-variant hover:text-primary underline underline-offset-4 py-2 px-3 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${ethiopicClass}`}
                  >
                    {copy.editResponse}
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </section>

        {/* 5G. CINEMATIC CLOSING */}
        <footer className="relative py-[72px] overflow-hidden border-t border-outline-variant text-center px-6 md:px-8">
          <ResilientImage
            src={WEDDING_IMAGES.portraitHabesha}
            alt={copy.closingAlt}
            fill
            sizes="100vw"
            className="object-cover object-top opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/75 to-midnight" />
          <div className="relative z-10 max-w-2xl mx-auto md:py-8 flex flex-col items-center gap-3 md:gap-4">
            <span className="font-headline text-2xl md:text-[30px] md:leading-[38px] text-primary tracking-widest">
              M &amp; D
            </span>
            <p
              className={`font-headline italic text-2xl md:text-[44px] md:leading-[52px] text-on-surface text-balance ${ethiopicClass}`}
            >
              {copy.closingMsg}
            </p>
            <p className="text-sm text-on-surface-variant">
              <span className="md:hidden">{copy.heroDateMobile}</span>
              <span className="hidden md:inline">{copy.heroDateDesktop}</span>
            </p>
            <button
              type="button"
              onClick={onReplayOpening}
              className={`mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[1.2px] text-primary/90 hover:text-ivory transition-colors duration-200 py-2 px-4 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${ethiopicClass}`}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.replayOpening}</span>
            </button>
          </div>
        </footer>
      </main>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            ref={lightboxDialogRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.alt[lang]}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-midnight/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 gap-4"
          >
            <button
              ref={lightboxCloseRef}
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={copy.closePhotoLabel}
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-surface-container text-on-surface flex items-center justify-center border border-outline-variant hover:border-primary hover:text-primary transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl h-[75vh] flex items-center justify-center"
            >
              <ResilientImage
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt[lang]}
                fill
                sizes="(max-width: 768px) 95vw, 672px"
                className="object-contain rounded-sm"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + GALLERY_ITEMS.length) %
                      GALLERY_ITEMS.length
                  )
                }
                aria-label={copy.prevPhotoLabel}
                className="absolute left-2 w-11 h-11 rounded-full bg-surface-container/90 text-on-surface flex items-center justify-center border border-outline-variant hover:border-primary hover:text-primary transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)
                }
                aria-label={copy.nextPhotoLabel}
                className="absolute right-2 w-11 h-11 rounded-full bg-surface-container/90 text-on-surface flex items-center justify-center border border-outline-variant hover:border-primary hover:text-primary transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center text-center gap-1"
            >
              <p
                className={`text-sm text-on-surface-variant ${ethiopicClass}`}
              >
                {activeLightboxItem.caption[lang]}
              </p>
              <span className="text-xs text-outline tabular-nums">
                {lightboxIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
