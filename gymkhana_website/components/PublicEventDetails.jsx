"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaArrowLeft,
  FaChevronLeft,
  FaChevronRight,
  FaExternalLinkAlt,
  FaTrophy,
} from "react-icons/fa";
import Reveal from "@/components/motion/Reveal";
import { councilFor, formatDate, statusFor } from "@/components/events/eventMeta";
import { formatTime } from "@/components/events/eventFields";

const STATUS_LABEL = { live: "Happening today", upcoming: "Upcoming", past: "Past event" };

// "Winner: Team Alpha" -> { label: "Winner", value: "Team Alpha" }; plain lines keep value only.
function parseResults(text) {
  return String(text)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const i = line.indexOf(":");
      if (i > 0 && i < 40) return { label: line.slice(0, i).trim(), value: line.slice(i + 1).trim() };
      return { label: null, value: line };
    });
}

function safeUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}

function InfoRow({ icon: Icon, label, children, accent }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pale" style={{ color: accent }}>
        <Icon size={15} aria-hidden />
      </span>
      <div>
        <dt className="text-xs font-bold uppercase tracking-wide text-muted">{label}</dt>
        <dd className="mt-0.5 text-[15px] font-semibold text-ink">{children}</dd>
      </div>
    </div>
  );
}

function Gallery({ images, title }) {
  const [current, setCurrent] = useState(0);
  const n = images.length;
  const go = (d) => setCurrent((c) => (c + d + n) % n);

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-[4px] border border-line bg-pale">
        {images.map((src, idx) => (
          <img
            key={src + idx}
            src={src}
            alt={`${title}, photo ${idx + 1} of ${n}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              idx === current ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={idx !== current}
          />
        ))}
        {n > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow hover:bg-white"
            >
              <FaChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow hover:bg-white"
            >
              <FaChevronRight />
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-navy/80 px-2.5 py-1 text-xs font-semibold text-white">
              {current + 1} / {n}
            </span>
          </>
        )}
      </div>

      {n > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
          {images.map((src, idx) => (
            <button
              key={src + idx}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Show photo ${idx + 1}`}
              aria-current={idx === current}
              className={`aspect-video overflow-hidden rounded-[3px] border-2 transition-colors ${
                idx === current ? "border-brand" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PublicEventDetails({ event }) {
  const images = (event.image_urls || []).filter(Boolean);
  const status = statusFor(event.event_date);
  const { color: accent } = councilFor(event.subtitle || "");

  const longDate = formatDate(event.event_date, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const start = formatTime(event.start_time);
  const end = formatTime(event.end_time);
  const timeText = start && end ? `${start} – ${end}` : start || end;

  const registrationUrl = event.registration_url ? safeUrl(event.registration_url) : null;
  const deadline = event.registration_deadline ? new Date(event.registration_deadline) : null;
  if (deadline) deadline.setHours(23, 59, 59, 999);
  const registrationOpen = registrationUrl && status !== "past" && (!deadline || deadline >= new Date());

  const results = event.results ? parseResults(event.results) : [];

  const hasDetails = Boolean(timeText || event.venue || registrationUrl);

  return (
    <div className="bg-white text-ink">
      {/* Banner */}
      <section className="relative overflow-hidden border-b border-line bg-pale">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1.5" style={{ backgroundColor: accent }} />
        <div className="container-site py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <Link href="/events" className="text-link inline-flex items-center gap-1.5">
              <FaArrowLeft size={12} aria-hidden /> All events
            </Link>
            <span aria-hidden>/</span>
            <span className="line-clamp-1 text-ink">{event.title}</span>
          </nav>

          <Reveal className="mt-6 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`tag ${status === "live" ? "!border-cult !bg-cult !text-white" : ""}`}
                style={status === "upcoming" ? { color: accent } : undefined}
              >
                {STATUS_LABEL[status]}
              </span>
              {event.subtitle && (
                <span className="eyebrow" style={{ color: accent }}>
                  {event.subtitle}
                </span>
              )}
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl md:text-5xl">{event.title}</h1>

            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-muted">
              <li className="inline-flex items-center gap-2">
                <FaCalendarAlt aria-hidden style={{ color: accent }} /> {longDate}
              </li>
              {timeText && (
                <li className="inline-flex items-center gap-2">
                  <FaClock aria-hidden style={{ color: accent }} /> {timeText}
                </li>
              )}
              {event.venue && (
                <li className="inline-flex items-center gap-2">
                  <FaMapMarkerAlt aria-hidden style={{ color: accent }} /> {event.venue}
                </li>
              )}
            </ul>

            {registrationOpen && (
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href={registrationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Register now <FaExternalLinkAlt size={12} aria-hidden />
                </a>
                {deadline && (
                  <span className="text-sm text-muted">
                    Registration closes {formatDate(event.registration_deadline, { day: "numeric", month: "long" })}
                  </span>
                )}
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Body */}
      <section className="container-site py-10 md:py-14">
        <div className={`grid gap-10 ${hasDetails ? "lg:grid-cols-[minmax(0,1fr)_320px]" : ""}`}>
          <div className="min-w-0 space-y-10">
            {images.length > 0 && (
              <Reveal>
                <Gallery images={images} title={event.title} />
              </Reveal>
            )}

            {event.description && (
              <Reveal>
                <h2 className="text-xl font-bold text-navy md:text-2xl">About the event</h2>
                <p className="mt-3 max-w-3xl whitespace-pre-wrap text-base leading-relaxed text-muted md:text-lg">
                  {event.description}
                </p>
              </Reveal>
            )}

            {results.length > 0 && (
              <Reveal>
                <h2 className="flex items-center gap-2 text-xl font-bold text-navy md:text-2xl">
                  <FaTrophy aria-hidden className="text-acad" /> Results
                </h2>
                <ol className="mt-4 divide-y divide-line rounded-[4px] border border-line">
                  {results.map((r, i) => (
                    <li key={i} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-baseline sm:gap-4">
                      {r.label && <span className="w-40 shrink-0 text-sm font-bold uppercase tracking-wide text-muted">{r.label}</span>}
                      <span className="font-semibold text-ink">{r.value}</span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}
          </div>

          {hasDetails && (
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="card p-5 md:p-6">
                <h2 className="eyebrow text-muted">Event details</h2>
                <dl className="mt-4 space-y-4">
                  <InfoRow icon={FaCalendarAlt} label="Date" accent={accent}>{longDate}</InfoRow>
                  {timeText && <InfoRow icon={FaClock} label="Time" accent={accent}>{timeText}</InfoRow>}
                  {event.venue && <InfoRow icon={FaMapMarkerAlt} label="Venue" accent={accent}>{event.venue}</InfoRow>}
                </dl>
                {registrationUrl && (
                  <div className="mt-6 border-t border-line pt-5">
                    {registrationOpen ? (
                      <a href={registrationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
                        Register now <FaExternalLinkAlt size={12} aria-hidden />
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-muted">Registration is closed.</p>
                    )}
                  </div>
                )}
              </div>
            </aside>
          )}
        </div>
      </section>
    </div>
  );
}
