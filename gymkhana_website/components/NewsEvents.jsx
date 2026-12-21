"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaArrowLeft, FaArrowRight, FaRegCalendarTimes } from "react-icons/fa";

// Placeholder events, shown while the DB has fewer than MIN_EVENTS upcoming events.
// Set SHOW_PLACEHOLDERS to false once real events are posted.
const dummyEvents = [
  {
    id: "sample-cultural-night",
    title: "Cultural Night",
    subtitle: "Arts and culture",
    description: "An evening of music, dance, and performances celebrating cultures from across campus.",
    event_date: "2026-12-27T18:30:00+05:30",
    image_urls: ["/images/home/closing-ceremony.jpg"],
  },
  {
    id: "sample-campus-run",
    title: "Campus Fun Run",
    subtitle: "Sports and wellness",
    description: "Join students and staff for a relaxed morning run, with routes for every pace.",
    event_date: "2027-01-04T06:30:00+05:30",
    image_urls: ["/images/home/campus-group.jpg"],
  },
  {
    id: "sample-project-expo",
    title: "Student Project Expo",
    subtitle: "Innovation and technology",
    description: "Explore student-built projects, meet the teams, and see ideas brought to life.",
    event_date: "2027-01-18T10:00:00+05:30",
    image_urls: ["/images/home/tech-meet.jpg"],
  },
  {
    id: "sample-ibcc-finals",
    title: "IBCC Finals",
    subtitle: "Inter-branch championship",
    description: "The last round of the inter-branch cultural championship.",
    event_date: "2027-01-24T17:00:00+05:30",
    image_urls: ["/images/home/trophy-group.jpg"],
  },
];

const SHOW_PLACEHOLDERS = true;
const MIN_EVENTS = 4;
const isSample = (event) => String(event.id).startsWith("sample-");

const ACCENTS = ["#b33a3a", "#1e6fb8", "#1f7a4d", "#a66a00", "#6b3fa0"];
const AUTOPLAY_MS = 3000; // a new poster comes to the centre every 3 seconds
const TZ = "Asia/Kolkata"; // same output on server and client

const parts = (value) => {
  const d = value ? new Date(value) : null;
  if (!d || Number.isNaN(d.getTime())) return null;
  const f = (o) => d.toLocaleString("en-GB", { timeZone: TZ, ...o });
  return {
    day: f({ day: "2-digit" }),
    month: f({ month: "short" }).toUpperCase(),
    time: f({ hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase(),
    weekday: f({ weekday: "short" }),
  };
};

// signed distance from the active poster, wrapping around the ends
const wrapDist = (i, active, n) => {
  let d = i - active;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
};

const DateBadge = ({ p, color }) => (
  <span className="absolute left-5 top-5 w-[4.25rem] overflow-hidden rounded-2xl bg-white text-center shadow-lg">
    <span className="block py-1 text-[11px] font-bold tracking-[0.1em] text-white" style={{ backgroundColor: color }}>
      {p.month}
    </span>
    <span className="block pb-1.5 pt-1 text-[1.75rem] font-extrabold leading-none tracking-tight text-navy">{p.day}</span>
  </span>
);

const Poster = ({ event, d, color, onFocus, isActive, reduce }) => {
  const p = parts(event.event_date);
  const image = event.image_urls?.[0];
  const abs = Math.abs(d);
  const hidden = abs > 2;

  return (
    <motion.div
      initial={false}
      animate={{
        x: `${d * (Math.abs(d) > 1 ? 82 : 92)}%`,
        scale: isActive ? 1 : abs === 1 ? 0.82 : 0.68,
        opacity: hidden ? 0 : isActive ? 1 : abs === 1 ? 0.55 : 0.25,
      }}
      transition={reduce ? { duration: 0 } : { duration: 1, ease: [0.45, 0, 0.55, 1] }}
      style={{ zIndex: 10 - abs, pointerEvents: hidden ? "none" : "auto" }}
      className="absolute left-1/2 top-0 -ml-[9.5rem] h-[26rem] w-[19rem] sm:-ml-[12.5rem] sm:h-[35rem] sm:w-[25rem]"
      aria-hidden={!isActive}
    >
      <div
        role={isActive ? undefined : "button"}
        tabIndex={isActive ? -1 : 0}
        onClick={isActive ? undefined : onFocus}
        onKeyDown={(e) => !isActive && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onFocus())}
        aria-label={isActive ? undefined : `Show ${event.title}`}
        className={`relative h-full w-full overflow-hidden rounded-[28px] bg-navy ${isActive ? "shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]" : "cursor-pointer"}`}
      >
        {image ? (
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${color}, #07234b)` }} />
        )}
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${color}26 0%, #041833f2 85%)` }} />
        {p && <DateBadge p={p} color={color} />}
        <div className="absolute inset-x-0 bottom-0 p-6">
          <span className="inline-block rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
            {event.subtitle || "Gymkhana event"}
          </span>
          <h3 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-white sm:text-[1.9rem]">{event.title}</h3>
          {p && (
            <p className="mt-1.5 text-sm font-medium text-[#bcd5f4]">
              {p.weekday}, {p.day} {p.month} · {p.time}
            </p>
          )}
          {isActive && (
            <Link href={isSample(event) ? "/events" : `/events/${event.id}`} className="btn mt-4 rounded-full bg-white !px-4 !py-2 text-[13px] text-navy hover:bg-pale">
              Event details <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// Poster carousel (Figma "Events option C"): tall posters on a dark stage,
// the centre one in focus. Moves on its own, pauses on hover.
const UpcomingEvents = ({ events = [] }) => {
  const reduce = useReducedMotion();
  const real = Array.isArray(events) ? events : [];
  const list = SHOW_PLACEHOLDERS ? [...real, ...dummyEvents.slice(0, Math.max(0, MIN_EVENTS - real.length))] : real;
  const n = list.length;

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((i) => n && setActive(((i % n) + n) % n), [n]);

  useEffect(() => {
    if (reduce || paused || n < 2) return undefined;
    const t = setTimeout(() => go(active + 1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [active, paused, reduce, n, go]);

  const color = ACCENTS[active % ACCENTS.length];

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="relative w-full scroll-mt-16 overflow-hidden bg-gradient-to-b from-navy to-[#041833] py-16 text-white md:py-20"
    >
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: color }}
        transition={{ duration: 1 }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[52rem] -translate-x-1/2 rounded-full opacity-40 blur-[160px]"
      />
      <div className="container-site relative">
        <div className="text-center">
          <p className="eyebrow mb-2 text-[#bcd5f4]">What&apos;s on</p>
          <h2 id="events-heading" className="text-3xl font-bold leading-tight tracking-tight sm:text-[2.3rem] sm:leading-[2.7rem]">
            Upcoming events
          </h2>
          <Link href="/events" className="mt-3 inline-flex text-sm font-semibold text-[#bcd5f4] hover:text-white hover:underline underline-offset-4">
            All events <span aria-hidden="true" className="ml-1">→</span>
          </Link>
        </div>

        {n > 0 ? (
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Upcoming events"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(active + 1);
              if (e.key === "ArrowLeft") go(active - 1);
            }}
            onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            className="mt-10 outline-none"
          >
            <div className="relative h-[26rem] sm:h-[35rem]">
              {list.map((event, i) => (
                <Poster
                  key={event.id}
                  event={event}
                  d={n === 1 ? 0 : wrapDist(i, active, n)}
                  isActive={i === active}
                  color={ACCENTS[i % ACCENTS.length]}
                  onFocus={() => go(i)}
                  reduce={reduce}
                />
              ))}
            </div>

            {n > 1 && (
              <div className="mt-8 flex items-center justify-center gap-4">
                <button type="button" aria-label="Previous event" onClick={() => go(active - 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 hover:bg-white/10">
                  <FaArrowLeft size={12} aria-hidden="true" />
                </button>
                <div className="flex items-center gap-2">
                  {list.map((e, i) => (
                    <button
                      key={e.id}
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`Go to ${e.title}`}
                      aria-current={i === active}
                      className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-7 bg-white" : "w-2 bg-white/30 hover:bg-white/60"}`}
                    />
                  ))}
                </div>
                <button type="button" aria-label="Next event" onClick={() => go(active + 1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy hover:bg-pale">
                  <FaArrowRight size={12} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="mx-auto mt-10 flex max-w-xl flex-col items-center rounded-[28px] border border-white/15 bg-white/5 px-6 py-16 text-center">
            <FaRegCalendarTimes className="mb-4 text-3xl text-[#bcd5f4]" aria-hidden="true" />
            <h3 className="text-xl font-bold">No upcoming events</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-[#bcd5f4]">
              There are no scheduled events at the moment. Browse the events page to see what has happened on campus.
            </p>
            <Link href="/events" className="btn mt-5 rounded-full bg-white text-sm text-navy hover:bg-pale">
              Browse events <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export { dummyEvents };
export default UpcomingEvents;
