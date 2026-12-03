"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Loader2, ShieldAlert } from "lucide-react";
import { RsvpSubmission, WEDDING_DATA } from "@/data/wedding";
import { getStoredRsvps, submitRsvpDemo } from "@/services/weddingStorage";

interface FormErrors {
  guestName?: string;
  phone?: string;
  guestCount?: string;
}

export const RsvpSection: React.FC = () => {
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guestCount, setGuestCount] = useState("1");
  const [dietaryOrMessage, setDietaryOrMessage] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<RsvpSubmission | null>(
    null
  );
  const [recentRsvps, setRecentRsvps] = useState<RsvpSubmission[]>([]);

  useEffect(() => {
    setRecentRsvps(getStoredRsvps());
  }, []);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (guestName.trim().length < 2) {
      nextErrors.guestName = "Please enter your full name (at least 2 characters).";
    }
    if (phone.trim().length > 0) {
      const digits = phone.replace(/[^\d]/g, "");
      if (digits.length < 7 || digits.length > 15) {
        nextErrors.phone = "Please enter a valid phone number or leave it blank.";
      }
    }
    if (attending === "yes") {
      const parsed = Number(guestCount);
      if (!Number.isInteger(parsed) || parsed < 1 || parsed > 6) {
        nextErrors.guestCount = "Please select between 1 and 6 guests.";
      }
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const saved = await submitRsvpDemo({
        guestName: guestName.trim(),
        phone: phone.trim(),
        attending,
        guestCount: attending === "yes" ? Number(guestCount) : 0,
        dietaryOrMessage: dietaryOrMessage.trim(),
      });
      setSubmittedRecord(saved);
      setRecentRsvps(getStoredRsvps());
      setGuestName("");
      setPhone("");
      setGuestCount("1");
      setDietaryOrMessage("");
      setErrors({});
    } catch {
      setSubmitError(
        "Unable to save your response to browser storage. Please verify storage permissions and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="bg-[#ede4d5] py-20 text-[#231c15] sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#8e5438]">
            Kindly Respond
          </p>
          <h2 className="mt-3 font-serif-display text-4xl font-normal tracking-tight text-[#231c15] sm:text-5xl">
            RSVP
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#5a4a3a] sm:text-base">
            Please let us know if you will join us at {WEDDING_DATA.venue.shortName}{" "}
            by {WEDDING_DATA.couple.rsvpDeadline}.
          </p>
        </div>

        <div className="mt-10 border border-[#b68e56]/45 bg-[#f6f0e6] p-6 shadow-md sm:p-10">
          {submittedRecord ? (
            <div className="py-4 text-center" role="status" aria-live="polite">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#4a5c47]" />
              <h3 className="mt-4 font-serif-display text-3xl text-[#231c15]">
                Thank You, {submittedRecord.guestName}
              </h3>
              <p className="mt-2 text-sm text-[#5a4a3a]">
                {submittedRecord.attending === "yes"
                  ? `Your attendance for ${submittedRecord.guestCount} ${
                      submittedRecord.guestCount === 1 ? "guest" : "guests"
                    } has been recorded in this browser demo.`
                  : "We will miss having you there, and we appreciate you letting us know."}
              </p>
              <p className="mt-4 text-xs text-[#5a4a3a]/80">
                Note: This preview stores submissions locally in your browser
                only and does not send emails or reach a live database.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedRecord(null)}
                className="mt-6 border border-[#8e5438] px-6 py-2.5 text-xs font-medium tracking-[0.2em] uppercase text-[#8e5438] transition hover:bg-[#8e5438] hover:text-[#f5efe6]"
              >
                Submit Another Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border border-red-700/35 bg-red-50 px-4 py-3 text-sm text-red-900"
                >
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="grid gap-6 sm:grid-cols-2">
                {/* Guest Name */}
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#5a4a3a]"
                  >
                    Guest Name <span className="text-[#8e5438]">*</span>
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (errors.guestName) {
                        setErrors((prev) => ({ ...prev, guestName: undefined }));
                      }
                    }}
                    placeholder="e.g. Meron Tadesse"
                    aria-invalid={Boolean(errors.guestName)}
                    className="mt-2 w-full border border-[#b68e56]/45 bg-[#fcf9f3] px-4 py-3 text-sm text-[#231c15] placeholder:text-[#5a4a3a]/45 focus:border-[#8e5438] focus:outline-none"
                  />
                  {errors.guestName && (
                    <p className="mt-1.5 text-xs text-[#8e3226]">
                      {errors.guestName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="rsvp-phone"
                    className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#5a4a3a]"
                  >
                    Phone Number{" "}
                    <span className="font-normal normal-case text-[#5a4a3a]/70">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="rsvp-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    placeholder="+251 911 000 000"
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-2 w-full border border-[#b68e56]/45 bg-[#fcf9f3] px-4 py-3 text-sm text-[#231c15] placeholder:text-[#5a4a3a]/45 focus:border-[#8e5438] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#8e3226]">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Attendance radio group */}
              <fieldset>
                <legend className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#5a4a3a]">
                  Will You Be Joining Us? <span className="text-[#8e5438]">*</span>
                </legend>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                  <label
                    className={`flex cursor-pointer items-center gap-3 border px-4 py-3.5 text-sm transition ${
                      attending === "yes"
                        ? "border-[#4a5c47] bg-[#4a5c47]/10 font-medium text-[#231c15]"
                        : "border-[#b68e56]/40 bg-[#fcf9f3] text-[#5a4a3a]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value="yes"
                      checked={attending === "yes"}
                      onChange={() => setAttending("yes")}
                      className="accent-[#4a5c47]"
                    />
                    <span>Joyfully Accepts</span>
                  </label>

                  <label
                    className={`flex cursor-pointer items-center gap-3 border px-4 py-3.5 text-sm transition ${
                      attending === "no"
                        ? "border-[#8e5438] bg-[#8e5438]/10 font-medium text-[#231c15]"
                        : "border-[#b68e56]/40 bg-[#fcf9f3] text-[#5a4a3a]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value="no"
                      checked={attending === "no"}
                      onChange={() => setAttending("no")}
                      className="accent-[#8e5438]"
                    />
                    <span>Regretfully Declines</span>
                  </label>
                </div>
              </fieldset>

              {/* Number of Guests */}
              {attending === "yes" && (
                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#5a4a3a]"
                  >
                    Number of Guests <span className="text-[#8e5438]">*</span>
                  </label>
                  <select
                    id="rsvp-guests"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="mt-2 w-full border border-[#b68e56]/45 bg-[#fcf9f3] px-4 py-3 text-sm text-[#231c15] focus:border-[#8e5438] focus:outline-none sm:w-48"
                  >
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <option key={num} value={String(num)}>
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                  {errors.guestCount && (
                    <p className="mt-1.5 text-xs text-[#8e3226]">
                      {errors.guestCount}
                    </p>
                  )}
                </div>
              )}

              {/* Dietary / Message */}
              <div>
                <label
                  htmlFor="rsvp-notes"
                  className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#5a4a3a]"
                >
                  Dietary Preferences or Note{" "}
                  <span className="font-normal normal-case text-[#5a4a3a]/70">
                    (optional)
                  </span>
                </label>
                <textarea
                  id="rsvp-notes"
                  rows={3}
                  maxLength={350}
                  value={dietaryOrMessage}
                  onChange={(e) => setDietaryOrMessage(e.target.value)}
                  placeholder="Let us know of any fasting/vegetarian preferences, allergies, or a warm note for Dawit & Lia..."
                  className="mt-2 w-full border border-[#b68e56]/45 bg-[#fcf9f3] px-4 py-3 text-sm text-[#231c15] placeholder:text-[#5a4a3a]/45 focus:border-[#8e5438] focus:outline-none"
                />
              </div>

              <div className="flex flex-col items-start justify-between gap-4 border-t border-[#b68e56]/30 pt-5 sm:flex-row sm:items-center">
                <p className="text-xs text-[#5a4a3a]/85">
                  Demo preview: responses save locally in your browser only.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#8e5438] bg-[#8e5438] px-8 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#f5efe6] transition hover:bg-[#a16143] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                >
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {isSubmitting ? "Recording RSVP…" : "Confirm RSVP"}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Local demo log of RSVPs saved in this browser */}
        {recentRsvps.length > 0 && (
          <div className="mt-6 border border-[#b68e56]/30 bg-[#f6f0e6]/70 p-5">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5a4a3a]">
              Your Saved Browser RSVPs ({recentRsvps.length})
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#5a4a3a]">
              {recentRsvps.slice(0, 3).map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-[#b68e56]/20 pb-2 last:border-b-0 last:pb-0"
                >
                  <span className="font-medium text-[#231c15]">
                    {item.guestName}
                  </span>
                  <span>
                    {item.attending === "yes"
                      ? `Attending (${item.guestCount})`
                      : "Unable to attend"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};
