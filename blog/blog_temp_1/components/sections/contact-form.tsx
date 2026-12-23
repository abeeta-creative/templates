"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) nextErrors.name = "Please share your name.";
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!subject.trim()) nextErrors.subject = "Please add a brief subject.";
    if (message.trim().length < 15) {
      nextErrors.message = "Please write at least 15 characters.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-border bg-card p-8 sm:p-10 space-y-4"
      >
        <CheckCircle2 className="h-6 w-6 text-accent" aria-hidden="true" />
        <h3 className="font-serif text-3xl text-foreground">
          Thank you for writing.
        </h3>
        <p className="text-sm leading-relaxed text-muted max-w-md">
          Your message has been received in demonstration mode. Before publishing
          this template, connect this form to Resend, Formspree, or a Next.js
          Server Action to deliver real inquiries.
        </p>
        <div className="pt-2">
          <Button variant="outline" onClick={() => setSubmitted(false)}>
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block text-[11px] font-medium uppercase tracking-[0.15em] text-foreground"
          >
            Name
          </label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
            placeholder="Elena Holm"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <p role="alert" className="text-xs text-accent">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block text-[11px] font-medium uppercase tracking-[0.15em] text-foreground"
          >
            Email
          </label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
            placeholder="elena@example.com"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p role="alert" className="text-xs text-accent">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-subject"
          className="block text-[11px] font-medium uppercase tracking-[0.15em] text-foreground"
        >
          Subject
        </label>
        <Input
          id="contact-subject"
          name="subject"
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }));
          }}
          placeholder="Story pitch, collaboration, or reader note"
          aria-invalid={Boolean(errors.subject)}
        />
        {errors.subject && (
          <p role="alert" className="text-xs text-accent">
            {errors.subject}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block text-[11px] font-medium uppercase tracking-[0.15em] text-foreground"
        >
          Message
        </label>
        <Textarea
          id="contact-message"
          name="message"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
          }}
          placeholder="Tell us about your project, pitch, or question..."
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && (
          <p role="alert" className="text-xs text-accent">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
        <Button type="submit" size="lg">
          Send message
        </Button>
        <p className="text-[11px] text-subtle">
          Demo form — submissions stay local until a backend is connected.
        </p>
      </div>
    </form>
  );
}
