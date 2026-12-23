"use client";

import { useActionState } from "react";
import { Mail } from "lucide-react";
import { sendMessage, type ContactState } from "@/app/actions";
import { pill } from "@/components/pill";

const start: ContactState = { status: "idle", message: "" };

const field =
  "w-full border-2 border-input bg-card px-5 py-2.5 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary";

// Sends you an email through app/actions.ts.
export function ContactForm() {
  const [state, send, sending] = useActionState(sendMessage, start);
  const { values } = state;

  return (
    <form action={send} className="mx-auto grid max-w-xl gap-4 sm:grid-cols-2">
      <input
        name="name"
        aria-label="Your name"
        placeholder="Your name"
        autoComplete="name"
        required
        maxLength={100}
        defaultValue={values?.name}
        className={`${field} rounded-full`}
      />
      <input
        name="email"
        type="email"
        aria-label="Your email"
        placeholder="Your email"
        autoComplete="email"
        required
        maxLength={254}
        defaultValue={values?.email}
        className={`${field} rounded-full`}
      />
      <textarea
        name="message"
        aria-label="Your message"
        placeholder="Your message"
        required
        maxLength={5000}
        rows={4}
        defaultValue={values?.message}
        className={`${field} resize-none rounded-3xl sm:col-span-2`}
      />
      {/* A trap for spam bots. People never see it or tab to it. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button type="submit" disabled={sending} className={`${pill.filled} cursor-pointer sm:col-span-2`}>
        <Mail aria-hidden className="size-4" />
        {sending ? "Sending..." : "Send Message"}
      </button>
      <p
        role="status"
        className={`min-h-6 text-sm sm:col-span-2 ${state.status === "error" ? "text-destructive" : "text-primary"}`}
      >
        {!sending && state.message}
      </p>
    </form>
  );
}
