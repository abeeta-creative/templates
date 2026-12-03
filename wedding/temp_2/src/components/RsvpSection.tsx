"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, RotateCcw, Send } from "lucide-react";
import {
  clearSavedRsvp,
  loadSavedRsvp,
  saveRsvpDemo,
  type RsvpSubmission,
} from "@/lib/storage";
import { WEDDING_DATA, pickText } from "@/data/wedding";
import { useLanguage } from "@/lib/i18n";
import { CornerFiligree, EthiopianDivider } from "./EthiopianOrnament";

interface FormErrors {
  fullName?: string;
  phone?: string;
  guestCount?: string;
  dietaryOrMessage?: string;
}

export function RsvpSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { locale } = useLanguage();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [attendance, setAttendance] = useState<"attending" | "unable">("attending");
  const [guestCount, setGuestCount] = useState<number>(1);
  const [dietaryOrMessage, setDietaryOrMessage] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [savedRsvp, setSavedRsvp] = useState<RsvpSubmission | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const existing = loadSavedRsvp();
      if (existing) {
        setSavedRsvp(existing);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    if (trimmedName.length < 2) {
      nextErrors.fullName = pickText(WEDDING_DATA.rsvp.errors.nameShort, locale);
    } else if (trimmedName.length > 80) {
      nextErrors.fullName = pickText(WEDDING_DATA.rsvp.errors.nameLong, locale);
    }

    const trimmedPhone = phone.trim();
    if (trimmedPhone.length > 0) {
      const digitsOnly = trimmedPhone.replace(/\D/g, "");
      if (
        !/^[+\d\s()-]+$/.test(trimmedPhone) ||
        digitsOnly.length < 7 ||
        digitsOnly.length > 16
      ) {
        nextErrors.phone = pickText(WEDDING_DATA.rsvp.errors.phoneInvalid, locale);
      }
    }

    if (attendance === "attending") {
      if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 6) {
        nextErrors.guestCount = pickText(WEDDING_DATA.rsvp.errors.guestRange, locale);
      }
    }

    if (dietaryOrMessage.trim().length > 400) {
      nextErrors.dietaryOrMessage = pickText(WEDDING_DATA.rsvp.errors.noteLong, locale);
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    window.setTimeout(() => {
      const record = saveRsvpDemo({
        fullName: fullName.trim(),
        phone: phone.trim(),
        attendance,
        guestCount: attendance === "attending" ? guestCount : 0,
        dietaryOrMessage: dietaryOrMessage.trim(),
      });
      setSavedRsvp(record);
      setIsEditing(false);
      setSubmitting(false);
    }, 320);
  };

  const handleStartEdit = () => {
    if (!savedRsvp) return;
    setFullName(savedRsvp.fullName);
    setPhone(savedRsvp.phone);
    setAttendance(savedRsvp.attendance);
    setGuestCount(
      savedRsvp.attendance === "attending" ? Math.max(1, savedRsvp.guestCount) : 1
    );
    setDietaryOrMessage(savedRsvp.dietaryOrMessage);
    setErrors({});
    setIsEditing(true);
  };

  const handleReset = () => {
    clearSavedRsvp();
    setSavedRsvp(null);
    setFullName("");
    setPhone("");
    setAttendance("attending");
    setGuestCount(1);
    setDietaryOrMessage("");
    setErrors({});
    setIsEditing(false);
  };

  return (
    <section
      id="rsvp"
      className="relative bg-[#5A1728] py-20 sm:py-28 text-[#F8F3E9]"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#E0C58B]">
            {pickText(WEDDING_DATA.rsvp.eyebrow, locale)}
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#F8F3E9] sm:text-5xl">
            {pickText(WEDDING_DATA.rsvp.title, locale)}
          </h2>
          <EthiopianDivider className="my-5" />
          <p className="mx-auto max-w-lg text-sm sm:text-base text-[#EDE3D2]/85">
            {pickText(WEDDING_DATA.rsvp.subtitle, locale)}
          </p>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="relative mt-12 rounded-3xl border border-[#C6A15B]/55 bg-[#F8F3E9] p-6 text-[#211B1B] shadow-[0_24px_70px_rgba(16,4,8,0.45)] sm:p-10"
        >
          <CornerFiligree className="absolute top-3 left-3" rotate={0} />
          <CornerFiligree className="absolute top-3 right-3" rotate={90} />
          <CornerFiligree className="absolute bottom-3 right-3" rotate={180} />
          <CornerFiligree className="absolute bottom-3 left-3" rotate={270} />

          {savedRsvp && !isEditing ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#5A1728] text-[#E0C58B]">
                <CheckCircle2 className="h-7 w-7" />
              </div>

              <h3 className="mt-4 font-serif text-3xl font-semibold text-[#35101C]">
                {savedRsvp.attendance === "attending"
                  ? pickText(WEDDING_DATA.rsvp.savedHeadingAttending, locale)
                  : pickText(WEDDING_DATA.rsvp.savedHeadingUnable, locale)}
              </h3>

              <p className="mt-2 text-sm text-[#211B1B]/75">
                {pickText(WEDDING_DATA.rsvp.savedBody, locale)}
              </p>

              <dl className="mx-auto mt-6 max-w-md divide-y divide-[#C6A15B]/25 rounded-2xl border border-[#C6A15B]/40 bg-[#EDE3D2]/45 px-5 py-3 text-left text-sm">
                <div className="flex justify-between py-2.5 gap-4">
                  <dt className="font-medium text-[#5A1728]">
                    {pickText(WEDDING_DATA.rsvp.fullNameLabel, locale)}
                  </dt>
                  <dd className="text-right text-[#211B1B]">{savedRsvp.fullName}</dd>
                </div>
                <div className="flex justify-between py-2.5 gap-4">
                  <dt className="font-medium text-[#5A1728]">
                    {pickText(WEDDING_DATA.rsvp.responseLabel, locale)}
                  </dt>
                  <dd className="text-right font-medium text-[#35101C]">
                    {savedRsvp.attendance === "attending"
                      ? pickText(WEDDING_DATA.rsvp.attendingOption, locale)
                      : pickText(WEDDING_DATA.rsvp.unableOption, locale)}
                  </dd>
                </div>
                {savedRsvp.attendance === "attending" && (
                  <div className="flex justify-between py-2.5 gap-4">
                    <dt className="font-medium text-[#5A1728]">
                      {pickText(WEDDING_DATA.rsvp.partySizeLabel, locale)}
                    </dt>
                    <dd className="text-right text-[#211B1B]">
                      {savedRsvp.guestCount}{" "}
                      {savedRsvp.guestCount === 1
                        ? pickText(WEDDING_DATA.rsvp.guestWordSingular, locale)
                        : pickText(WEDDING_DATA.rsvp.guestWordPlural, locale)}
                    </dd>
                  </div>
                )}
                {savedRsvp.phone && (
                  <div className="flex justify-between py-2.5 gap-4">
                    <dt className="font-medium text-[#5A1728]">
                      {pickText(WEDDING_DATA.rsvp.phoneLabel, locale)}
                    </dt>
                    <dd className="text-right text-[#211B1B]">{savedRsvp.phone}</dd>
                  </div>
                )}
                {savedRsvp.dietaryOrMessage && (
                  <div className="py-2.5">
                    <dt className="font-medium text-[#5A1728]">
                      {pickText(WEDDING_DATA.rsvp.dietaryLabel, locale)}
                    </dt>
                    <dd className="mt-1 text-[#211B1B]/85">
                      {savedRsvp.dietaryOrMessage}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleStartEdit}
                  className="inline-flex items-center gap-2 rounded-full bg-[#5A1728] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F8F3E9] transition hover:bg-[#35101C]"
                >
                  {pickText(WEDDING_DATA.rsvp.updateButton, locale)}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A15B]/65 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#5A1728] transition hover:bg-[#EDE3D2]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {pickText(WEDDING_DATA.rsvp.clearButton, locale)}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="rsvp-full-name"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#35101C]"
                >
                  {pickText(WEDDING_DATA.rsvp.fullNameLabel, locale)}{" "}
                  <span className="text-[#5A1728]">*</span>
                </label>
                <input
                  id="rsvp-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName)
                      setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  placeholder={pickText(WEDDING_DATA.rsvp.fullNamePlaceholder, locale)}
                  aria-invalid={Boolean(errors.fullName)}
                  className="mt-2 w-full rounded-xl border border-[#C6A15B]/55 bg-white px-4 py-3 text-sm text-[#211B1B] placeholder:text-[#211B1B]/40 focus:border-[#5A1728] focus:outline-none"
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#8E1D34]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Phone & Guest Count */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rsvp-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#35101C]"
                  >
                    {pickText(WEDDING_DATA.rsvp.phoneLabel, locale)}{" "}
                    <span className="font-normal text-[#211B1B]/55">
                      {pickText(WEDDING_DATA.rsvp.optionalTag, locale)}
                    </span>
                  </label>
                  <input
                    id="rsvp-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone)
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="+251 91 234 5678"
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-2 w-full rounded-xl border border-[#C6A15B]/55 bg-white px-4 py-3 text-sm text-[#211B1B] placeholder:text-[#211B1B]/40 focus:border-[#5A1728] focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#8E1D34]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#35101C]"
                  >
                    {pickText(WEDDING_DATA.rsvp.guestCountLabel, locale)}
                  </label>
                  <select
                    id="rsvp-guests"
                    value={attendance === "attending" ? guestCount : 0}
                    disabled={attendance === "unable"}
                    onChange={(e) => {
                      setGuestCount(Number(e.target.value));
                      if (errors.guestCount)
                        setErrors((prev) => ({ ...prev, guestCount: undefined }));
                    }}
                    className="mt-2 w-full rounded-xl border border-[#C6A15B]/55 bg-white px-4 py-3 text-sm text-[#211B1B] focus:border-[#5A1728] focus:outline-none disabled:cursor-not-allowed disabled:bg-[#EDE3D2]/60 disabled:text-[#211B1B]/50"
                  >
                    {attendance === "unable" ? (
                      <option value={0}>
                        {pickText(WEDDING_DATA.rsvp.unableGuestOption, locale)}
                      </option>
                    ) : (
                      [1, 2, 3, 4, 5, 6].map((num) => (
                        <option key={num} value={num}>
                          {num}{" "}
                          {num === 1
                            ? pickText(WEDDING_DATA.rsvp.guestWordSingular, locale)
                            : pickText(WEDDING_DATA.rsvp.guestWordPlural, locale)}
                        </option>
                      ))
                    )}
                  </select>
                  {errors.guestCount && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#8E1D34]">
                      {errors.guestCount}
                    </p>
                  )}
                </div>
              </div>

              {/* Attendance Confirmation */}
              <fieldset>
                <legend className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#35101C]">
                  {pickText(WEDDING_DATA.rsvp.attendanceLabel, locale)}{" "}
                  <span className="text-[#5A1728]">*</span>
                </legend>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                  <label
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 transition ${
                      attendance === "attending"
                        ? "border-[#5A1728] bg-[#5A1728] text-[#F8F3E9]"
                        : "border-[#C6A15B]/55 bg-white text-[#211B1B] hover:border-[#5A1728]/60"
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value="attending"
                      checked={attendance === "attending"}
                      onChange={() => setAttendance("attending")}
                      className="sr-only"
                    />
                    <span
                      className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                        attendance === "attending"
                          ? "border-[#E0C58B]"
                          : "border-[#C6A15B]"
                      }`}
                    >
                      {attendance === "attending" && (
                        <span className="h-2 w-2 rounded-full bg-[#E0C58B]" />
                      )}
                    </span>
                    <span className="text-sm font-medium">
                      {pickText(WEDDING_DATA.rsvp.attendingOption, locale)}
                    </span>
                  </label>

                  <label
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 transition ${
                      attendance === "unable"
                        ? "border-[#35101C] bg-[#35101C] text-[#F8F3E9]"
                        : "border-[#C6A15B]/55 bg-white text-[#211B1B] hover:border-[#5A1728]/60"
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value="unable"
                      checked={attendance === "unable"}
                      onChange={() => setAttendance("unable")}
                      className="sr-only"
                    />
                    <span
                      className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                        attendance === "unable" ? "border-[#E0C58B]" : "border-[#C6A15B]"
                      }`}
                    >
                      {attendance === "unable" && (
                        <span className="h-2 w-2 rounded-full bg-[#E0C58B]" />
                      )}
                    </span>
                    <span className="text-sm font-medium">
                      {pickText(WEDDING_DATA.rsvp.unableOption, locale)}
                    </span>
                  </label>
                </div>
              </fieldset>

              {/* Dietary or Special Message */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="rsvp-dietary"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#35101C]"
                  >
                    {pickText(WEDDING_DATA.rsvp.dietaryLabel, locale)}{" "}
                    <span className="font-normal text-[#211B1B]/55">
                      {pickText(WEDDING_DATA.rsvp.optionalTag, locale)}
                    </span>
                  </label>
                  <span className="text-[11px] text-[#211B1B]/55">
                    {dietaryOrMessage.length}/400
                  </span>
                </div>
                <textarea
                  id="rsvp-dietary"
                  rows={3}
                  maxLength={400}
                  value={dietaryOrMessage}
                  onChange={(e) => {
                    setDietaryOrMessage(e.target.value);
                    if (errors.dietaryOrMessage) {
                      setErrors((prev) => ({ ...prev, dietaryOrMessage: undefined }));
                    }
                  }}
                  placeholder={pickText(WEDDING_DATA.rsvp.dietaryPlaceholder, locale)}
                  className="mt-2 w-full rounded-xl border border-[#C6A15B]/55 bg-white px-4 py-3 text-sm text-[#211B1B] placeholder:text-[#211B1B]/40 focus:border-[#5A1728] focus:outline-none"
                />
                {errors.dietaryOrMessage && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#8E1D34]">
                    {errors.dietaryOrMessage}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                {isEditing && (
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="rounded-full border border-[#C6A15B]/60 px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#5A1728] transition hover:bg-[#EDE3D2]"
                  >
                    {pickText(WEDDING_DATA.rsvp.cancelLabel, locale)}
                  </button>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#5A1728] px-8 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-[#F8F3E9] shadow-[0_10px_28px_rgba(90,23,40,0.24)] transition hover:bg-[#35101C] disabled:opacity-60"
                >
                  <Send className="h-4 w-4 text-[#E0C58B]" />
                  <span>
                    {submitting
                      ? pickText(WEDDING_DATA.rsvp.submittingLabel, locale)
                      : pickText(WEDDING_DATA.rsvp.submitLabel, locale)}
                  </span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
