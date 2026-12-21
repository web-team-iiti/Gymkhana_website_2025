"use client";

import { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaChevronLeft, FaChevronRight, FaRegFolderOpen } from "react-icons/fa";
import { councilFor, formatDate, statusFor } from "./eventMeta";

// Event cards, Figma "Event cards · option E (timeline rail)".
// Desktop: a horizontal rail in date order. Cards alternate above and below it.
// On scroll into view the blue progress line draws up to "Today" (1s ease-out),
// cards pop in along the rail (scale 0.9 → 1, small stagger) and the Today
// marker pulses. Arrows (or trackpad / drag-scroll) move along the rail.
// Phones: the same events as a vertical timeline.

const COL = 232; // px per event column
const TODAY_W = 104; // px for the Today marker column
const EASE = [0.16, 1, 0.3, 1];

function Card({ e, reduce, i }) {
  const { color } = councilFor(e.subtitle);
  const status = statusFor(e.event_date);
  const past = status === "past";
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.06, ease: EASE }}
      className={`group relative w-full overflow-hidden rounded-[8px] border border-line bg-white shadow-[0_8px_20px_-14px_rgba(7,35,75,0.35)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_-18px_rgba(7,35,75,0.5)] ${past ? "opacity-70 hover:opacity-100" : ""}`}
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1" style={{ background: color }} />
      <div className="p-4 pt-5">
        <div className="flex items-center gap-2">
          <p className="eyebrow !text-[12px]" style={{ color }}>
            {formatDate(e.event_date, { day: "2-digit", month: "short" })}
          </p>
          {status === "live" && <span className="tag !border-cult !bg-cult !text-white">Live now</span>}
        </div>
        <h3 className={`mt-1.5 line-clamp-2 text-base font-bold leading-snug ${past ? "text-muted" : "text-ink"}`}>{e.title}</h3>
        <p className="mt-1 truncate text-xs text-muted">{e.subtitle || "General event"}</p>
        <Link href={`/events/${e.id}`} className="text-link mt-3 !text-xs after:absolute after:inset-0">
          {past ? "View gallery" : "Details"} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </motion.article>
  );
}

function TodayMarker({ vertical = false }) {
  return (
    <span className={`relative flex items-center justify-center ${vertical ? "h-4 w-4" : "h-5 w-5"}`} aria-hidden="true">
      <span className="absolute inline-flex h-full w-full rounded-full bg-brand/40 animate-ping" style={{ animationDuration: "1.6s" }} />
      <span className="relative inline-flex h-full w-full rounded-full border-[3px] border-white bg-brand shadow" />
    </span>
  );
}

export default function EventsTimeline({ events = [] }) {
  const reduce = useReducedMotion();
  const scroller = useRef(null);

  const sorted = useMemo(
    () => [...events].sort((a, b) => new Date(a.event_date) - new Date(b.event_date)),
    [events],
  );
  const pastCount = sorted.filter((e) => statusFor(e.event_date) === "past").length;
  const past = sorted.slice(0, pastCount);
  const upcoming = sorted.slice(pastCount);
  const todayX = 16 + pastCount * COL + TODAY_W / 2; // 16px = left padding of the rail

  // Start with "Today" in view (a little past events stay visible on the left).
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = Math.max(0, pastCount * COL - COL * 1.5);
  }, [pastCount]);

  const scrollBy = (dir) => scroller.current?.scrollBy({ left: dir * COL * 2, behavior: reduce ? "auto" : "smooth" });

  if (sorted.length === 0) {
    return (
      <div className="card flex flex-col items-center justify-center py-20 text-center text-muted">
        <FaRegFolderOpen size={40} className="mb-4 text-brand" aria-hidden="true" />
        <p className="text-xl font-bold text-ink">No events found.</p>
        <p className="mt-1 text-sm">Try adjusting your search or filter.</p>
      </div>
    );
  }

  const column = (e, i) => {
    const up = i % 2 === 0;
    const { color } = councilFor(e.subtitle);
    return (
      <li key={e.id} className="relative h-full shrink-0" style={{ width: COL }}>
        <div className={`absolute inset-x-4 ${up ? "bottom-[calc(50%+44px)]" : "top-[calc(50%+44px)]"}`}>
          <Card e={e} reduce={reduce} i={i} />
        </div>
        <span aria-hidden="true" className={`absolute left-1/2 w-px -translate-x-1/2 bg-line ${up ? "bottom-1/2 h-11" : "top-1/2 h-11"}`} />
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] bg-white"
          style={{ borderColor: color }}
        />
      </li>
    );
  };

  return (
    <section aria-labelledby="events-timeline-heading">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h2 id="events-timeline-heading" className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-[2.3rem] sm:leading-[2.7rem]">
            Events timeline
          </h2>
          <p className="mt-1 text-sm text-muted">
            {upcoming.length} upcoming · {past.length} past
          </p>
        </div>
        <div className="hidden gap-2 md:flex">
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Earlier events" className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-brand transition-colors hover:border-brand">
            <FaChevronLeft size={14} />
          </button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Later events" className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-brand transition-colors hover:border-brand">
            <FaChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Desktop / tablet: horizontal rail */}
      <div
        ref={scroller}
        className="relative hidden overflow-x-auto rounded-[8px] bg-gradient-to-b from-white to-pale [scrollbar-width:none] md:block"
        tabIndex={0}
        aria-label="Events in date order. Scroll sideways for more."
      >
        <div className="relative h-[460px]" style={{ width: sorted.length * COL + TODAY_W + 32 }}>
          <span aria-hidden="true" className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-line" />
          <motion.span
            aria-hidden="true"
            className="absolute left-0 top-1/2 h-1 -translate-y-1/2 origin-left rounded-full bg-brand"
            style={{ width: todayX }}
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          />
          <ol className="relative flex h-full pl-4">
            {past.map((e, i) => column(e, i))}
            <li className="relative h-full shrink-0" style={{ width: TODAY_W }} aria-label="Today">
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <TodayMarker />
              </span>
              <span className="eyebrow absolute left-1/2 top-[calc(50%+18px)] -translate-x-1/2 !text-[11px] text-brand">Today</span>
            </li>
            {upcoming.map((e, i) => column(e, pastCount + i))}
          </ol>
        </div>
      </div>

      {/* Phones: vertical timeline */}
      <ol className="relative space-y-4 pl-8 md:hidden">
        <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-0 w-0.5 bg-line" />
        {past.map((e, i) => (
          <li key={e.id} className="relative">
            <span aria-hidden="true" className="absolute -left-8 top-5 h-4 w-4 rounded-full border-[3px] bg-white" style={{ borderColor: councilFor(e.subtitle).color }} />
            <Card e={e} reduce={reduce} i={i} />
          </li>
        ))}
        <li className="relative flex items-center gap-3 py-1" aria-label="Today">
          <span className="absolute -left-8">
            <TodayMarker vertical />
          </span>
          <span className="eyebrow !text-[11px] text-brand">Today</span>
        </li>
        {upcoming.map((e, i) => (
          <li key={e.id} className="relative">
            <span aria-hidden="true" className="absolute -left-8 top-5 h-4 w-4 rounded-full border-[3px] bg-white" style={{ borderColor: councilFor(e.subtitle).color }} />
            <Card e={e} reduce={reduce} i={i} />
          </li>
        ))}
      </ol>
    </section>
  );
}
