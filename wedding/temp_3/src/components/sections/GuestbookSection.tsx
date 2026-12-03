"use client";

import React, { useEffect, useState } from "react";
import { Check, Loader2, MessageSquareHeart } from "lucide-react";
import { GuestMessage, WEDDING_DATA } from "@/data/wedding";
import {
  addGuestMessageDemo,
  getStoredGuestMessages,
} from "@/services/weddingStorage";

export const GuestbookSection: React.FC = () => {
  const [messages, setMessages] = useState<GuestMessage[]>(
    WEDDING_DATA.initialGuestMessages
  );
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [justPosted, setJustPosted] = useState(false);

  useEffect(() => {
    setMessages(getStoredGuestMessages());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setJustPosted(false);

    if (name.trim().length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return;
    }
    if (message.trim().length < 6) {
      setError("Please write a short blessing or message (at least 6 characters).");
      return;
    }

    setIsSubmitting(true);
    try {
      const updated = await addGuestMessageDemo(name, message);
      setMessages(updated);
      setName("");
      setMessage("");
      setJustPosted(true);
    } catch {
      setError("Could not save your message to local browser storage.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="guestbook"
      className="bg-[#f6f0e6] py-20 text-[#231c15] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#8e5438]">
            Blessings &amp; Wishes
          </p>
          <h2 className="mt-3 font-serif-display text-4xl font-normal tracking-tight text-[#231c15] sm:text-5xl">
            Guest Message Board
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5a4a3a] sm:text-base">
            Share a warm blessing, memory, or piece of marriage wisdom for Dawit
            &amp; Lia.{" "}
            <span className="font-medium text-[#4a5c47]">
              Messages in this demo are stored locally in your browser.
            </span>
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Submission Form */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#b68e56]/40 bg-[#ede4d5]/70 p-6 shadow-sm sm:p-8"
            >
              <div className="flex items-center gap-2.5 text-[#8e5438]">
                <MessageSquareHeart className="h-5 w-5" />
                <h3 className="font-serif-display text-2xl text-[#231c15]">
                  Leave a Wish
                </h3>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 border border-red-700/30 bg-red-50 px-3.5 py-2.5 text-xs text-red-900"
                >
                  {error}
                </p>
              )}

              {justPosted && (
                <p
                  role="status"
                  className="mt-4 flex items-center gap-2 border border-[#4a5c47]/40 bg-[#4a5c47]/10 px-3.5 py-2.5 text-xs font-medium text-[#2f3d2d]"
                >
                  <Check className="h-4 w-4" />
                  Your message has been added locally to the board!
                </p>
              )}

              <div className="mt-5">
                <label
                  htmlFor="guestbook-name"
                  className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#5a4a3a]"
                >
                  Your Name <span className="text-[#8e5438]">*</span>
                </label>
                <input
                  id="guestbook-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Samuel & Rahel"
                  className="mt-2 w-full border border-[#b68e56]/45 bg-[#fcf9f3] px-4 py-3 text-sm text-[#231c15] placeholder:text-[#5a4a3a]/45 focus:border-[#8e5438] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="guestbook-message"
                    className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#5a4a3a]"
                  >
                    Message <span className="text-[#8e5438]">*</span>
                  </label>
                  <span className="text-[11px] text-[#5a4a3a]/70">
                    {message.length}/360
                  </span>
                </div>
                <textarea
                  id="guestbook-message"
                  rows={4}
                  required
                  maxLength={360}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your warm wishes for the couple..."
                  className="mt-2 w-full border border-[#b68e56]/45 bg-[#fcf9f3] px-4 py-3 text-sm text-[#231c15] placeholder:text-[#5a4a3a]/45 focus:border-[#8e5438] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-[#4a5c47] bg-[#4a5c47] px-6 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#f5efe6] transition hover:bg-[#3d4d3a] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {isSubmitting ? "Posting Message…" : "Post to Message Board"}
              </button>

              <p className="mt-3 text-[11px] leading-relaxed text-[#5a4a3a]/80">
                Local browser persistence active: wishes posted here remain saved
                on this device.
              </p>
            </form>
          </div>

          {/* Messages List */}
          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {messages.map((entry) => {
                const formattedDate = new Date(entry.createdAt).toLocaleDateString(
                  "en-US",
                  { month: "short", day: "numeric", year: "numeric" }
                );
                return (
                  <article
                    key={entry.id}
                    className="flex flex-col justify-between border border-[#b68e56]/35 bg-[#fcf9f3] p-6 shadow-xs"
                  >
                    <p className="font-serif-display text-lg leading-relaxed text-[#231c15]">
                      “{entry.message}”
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#b68e56]/25 pt-3 text-xs">
                      <span className="font-semibold tracking-[0.12em] uppercase text-[#8e5438]">
                        {entry.name}
                      </span>
                      <span className="text-[#5a4a3a]/75">{formattedDate}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
