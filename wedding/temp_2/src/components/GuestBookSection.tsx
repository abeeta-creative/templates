"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, MessageCircleHeart, Send } from "lucide-react";
import { WEDDING_DATA, pickText } from "@/data/wedding";
import { useLanguage } from "@/lib/i18n";
import {
  loadGuestBookEntries,
  saveGuestBookEntryDemo,
  type GuestBookEntry,
} from "@/lib/storage";
import { EthiopianDivider } from "./EthiopianOrnament";

const MAX_MESSAGE_LENGTH = 360;

interface DisplayMessage {
  id: string;
  guestName: string;
  subtitle: string;
  message: string;
  isLocalNote: boolean;
}

export function GuestBookSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { locale } = useLanguage();

  const [guestName, setGuestName] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ guestName?: string; message?: string }>({});
  const [localEntries, setLocalEntries] = useState<GuestBookEntry[]>([]);
  const [submittedGuestName, setSubmittedGuestName] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLocalEntries(loadGuestBookEntries());
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedMsg = message.trim();

    const nextErrors: { guestName?: string; message?: string } = {};
    if (trimmedName.length < 2) {
      nextErrors.guestName = pickText(WEDDING_DATA.guestbook.errors.nameShort, locale);
    } else if (trimmedName.length > 60) {
      nextErrors.guestName = pickText(WEDDING_DATA.guestbook.errors.nameLong, locale);
    }

    if (trimmedMsg.length < 5) {
      nextErrors.message = pickText(WEDDING_DATA.guestbook.errors.msgShort, locale);
    } else if (trimmedMsg.length > MAX_MESSAGE_LENGTH) {
      nextErrors.message = pickText(WEDDING_DATA.guestbook.errors.msgLong, locale);
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedGuestName(null);
      return;
    }

    setErrors({});
    const saved = saveGuestBookEntryDemo(trimmedName, trimmedMsg);
    setLocalEntries((prev) => [saved, ...prev]);
    setGuestName("");
    setMessage("");
    setSubmittedGuestName(saved.guestName);
  };

  const allMessages: DisplayMessage[] = [
    ...localEntries.map((entry) => ({
      id: entry.id,
      guestName: entry.guestName,
      subtitle: pickText(WEDDING_DATA.guestbook.guestSubtitle, locale),
      message: entry.message,
      isLocalNote: true,
    })),
    ...WEDDING_DATA.seededMessages.map((seed) => ({
      id: seed.id,
      guestName: pickText(seed.guestName, locale),
      subtitle: pickText(seed.relationship, locale),
      message: pickText(seed.message, locale),
      isLocalNote: false,
    })),
  ];

  return (
    <section
      id="guestbook"
      className="relative bg-[#EDE3D2]/60 py-20 sm:py-28 border-t border-[#C6A15B]/25"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#5A1728]/80">
            {pickText(WEDDING_DATA.guestbook.eyebrow, locale)}
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#35101C] sm:text-5xl">
            {pickText(WEDDING_DATA.guestbook.title, locale)}
          </h2>
          <EthiopianDivider className="my-5" />
          <p className="text-sm sm:text-base text-[#211B1B]/75">
            {pickText(WEDDING_DATA.guestbook.subtitle, locale)}
          </p>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Form */}
          <div className="lg:col-span-5 rounded-3xl border border-[#C6A15B]/45 bg-[#F8F3E9] p-6 sm:p-8 shadow-sm">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="guestbook-name"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#35101C]"
                >
                  {pickText(WEDDING_DATA.guestbook.nameLabel, locale)}{" "}
                  <span className="text-[#5A1728]">*</span>
                </label>
                <input
                  id="guestbook-name"
                  type="text"
                  maxLength={60}
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (errors.guestName)
                      setErrors((prev) => ({ ...prev, guestName: undefined }));
                  }}
                  placeholder={pickText(WEDDING_DATA.guestbook.namePlaceholder, locale)}
                  aria-invalid={Boolean(errors.guestName)}
                  className="mt-2 w-full rounded-xl border border-[#C6A15B]/55 bg-white px-4 py-3 text-sm text-[#211B1B] placeholder:text-[#211B1B]/40 focus:border-[#5A1728] focus:outline-none"
                />
                {errors.guestName && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#8E1D34]">
                    {errors.guestName}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="guestbook-message"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#35101C]"
                  >
                    {pickText(WEDDING_DATA.guestbook.messageLabel, locale)}{" "}
                    <span className="text-[#5A1728]">*</span>
                  </label>
                  <span
                    className={`text-[11px] ${
                      message.length > MAX_MESSAGE_LENGTH - 30
                        ? "text-[#8E1D34] font-medium"
                        : "text-[#211B1B]/55"
                    }`}
                  >
                    {message.length}/{MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="guestbook-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message)
                      setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder={pickText(WEDDING_DATA.guestbook.messagePlaceholder, locale)}
                  aria-invalid={Boolean(errors.message)}
                  className="mt-2 w-full rounded-xl border border-[#C6A15B]/55 bg-white px-4 py-3 text-sm text-[#211B1B] placeholder:text-[#211B1B]/40 focus:border-[#5A1728] focus:outline-none"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#8E1D34]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5A1728] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F8F3E9] shadow-[0_8px_24px_rgba(90,23,40,0.22)] transition hover:bg-[#35101C]"
              >
                <Send className="h-4 w-4 text-[#E0C58B]" />
                <span>{pickText(WEDDING_DATA.guestbook.submitLabel, locale)}</span>
              </button>

              <AnimatePresence>
                {submittedGuestName && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className="flex items-start gap-2 rounded-xl border border-[#C6A15B]/60 bg-[#EDE3D2] px-4 py-3 text-xs text-[#35101C]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5A1728]" />
                    <span>
                      {pickText(WEDDING_DATA.guestbook.successPrefix, locale)}{" "}
                      {submittedGuestName}!{" "}
                      {pickText(WEDDING_DATA.guestbook.successSuffix, locale)}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

          {/* Right: Wishes Feed */}
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {allMessages.map((item) => (
              <motion.article
                key={item.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col justify-between rounded-2xl border border-[#C6A15B]/35 bg-[#F8F3E9] p-6 shadow-sm"
              >
                <div>
                  <MessageCircleHeart className="h-5 w-5 text-[#C6A15B]" />
                  <p className="mt-3 text-sm leading-relaxed text-[#211B1B]/85">
                    &ldquo;{item.message}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#C6A15B]/25 pt-3">
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#35101C]">
                      {item.guestName}
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#5A1728]/70">
                      {item.subtitle}
                    </p>
                  </div>
                  {item.isLocalNote && (
                    <span className="rounded-full bg-[#5A1728]/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#5A1728]">
                      {pickText(WEDDING_DATA.guestbook.yourNoteBadge, locale)}
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
