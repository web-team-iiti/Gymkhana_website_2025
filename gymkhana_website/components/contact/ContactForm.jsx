"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";

// Message form (Figma "Contact details" option B). Sends through /api/contact.
// If email isn't set up on the server (no RESEND_API_KEY) or sending fails,
// it falls back to opening the visitor's mail app with the message filled in.
const TOPICS = ["General", "Clubs", "Events", "Portal help"];
const TO = "studentgym@iiti.ac.in";

export default function ContactForm() {
  const reduce = useReducedMotion();
  const [topic, setTopic] = useState("General");
  // idle | sending | sent | mailto | error
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  function openMailApp(f) {
    const subject = `[${topic}] Message from ${f.get("name") || "a student"}`;
    const body = `${f.get("message") || ""}\n\nFrom: ${f.get("name") || ""} <${f.get("email") || ""}>`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          email: f.get("email"),
          message: f.get("message"),
          topic,
          website: f.get("website"),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        form.reset();
        setStatus("sent");
        return;
      }
      if (data.fallback) {
        openMailApp(f);
        setStatus("mailto");
        return;
      }
      setError(data.message || "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      // Network problem: let the visitor send it from their own mail app.
      openMailApp(f);
      setStatus("mailto");
    }
  }

  const note = {
    sent: { text: "Message sent. We'll reply to your email.", cls: "text-snt" },
    mailto: { text: "Opening your mail app…", cls: "text-snt" },
    error: { text: error, cls: "text-cult" },
  }[status];

  const input =
    "mt-1.5 h-11 w-full rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <h2 className="text-[1.4rem] font-bold">Send a message</h2>
      {/* Honeypot for bots: hidden from people and screen readers */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold text-muted">
          Your name
          <input name="name" required maxLength={100} autoComplete="name" className={input} />
        </label>
        <label className="text-xs font-semibold text-muted">
          @iiti.ac.in email
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={input} />
        </label>
      </div>
      <fieldset>
        <legend className="text-xs font-semibold text-muted">Topic</legend>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className={`relative rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors ${topic === t ? "text-white" : "bg-pale text-ink hover:bg-line"}`}
            >
              {topic === t && (
                <motion.span layoutId="topic-pill" className="absolute inset-0 -z-0 rounded-full bg-navy" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
              )}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <label className="text-xs font-semibold text-muted">
        Message
        <textarea name="message" required maxLength={5000} rows={5} className={`${input} h-auto resize-y py-2.5`} />
      </label>
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn btn-primary rounded-lg transition-transform active:scale-[0.98] disabled:cursor-wait disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : <>Send message <span aria-hidden="true">→</span></>}
        </button>
        <AnimatePresence mode="wait">
          {note && (
            <motion.span
              key={status}
              role="status"
              initial={reduce ? false : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className={`text-xs font-semibold ${note.cls}`}
            >
              {note.text}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-muted">Messages go to {TO}.</p>
    </form>
  );
}
