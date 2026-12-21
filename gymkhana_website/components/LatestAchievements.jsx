"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, motion, useMotionValue } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaArrowLeft, FaArrowRight, FaTrophy } from "react-icons/fa";
import SectionHeading from "./ui/SectionHeading";

const dummyAchievements = [
  {
    id: 1,
    council_id: 1,
    council_name: "Science and Technology Council",
    council_color: "#1f7a4d",
    title: "Gold at Inter IIT Tech Meet 14.0",
    description:
      "Robotics and Cynaptics teams took gold in two problem statements at Inter IIT Tech Meet 14.0, Patna.",
    image_url: "/images/home/trophy-lift.jpg",
    achievement_date: "2026-11-20T00:00:00.000Z",
  },
  {
    id: 2,
    council_id: 3,
    council_name: "Sports Council",
    council_color: "#1e6fb8",
    title: "Silver at Inter IIT Sports Meet",
    description: "Athletics and basketball squads brought home silver after an unbeaten league stage.",
    image_url: "/images/home/team-trophy.jpg",
    achievement_date: "2026-10-12T00:00:00.000Z",
  },
  {
    id: 3,
    council_id: 4,
    council_name: "Cultural Council",
    council_color: "#b33a3a",
    title: "Dance crew wins street dance at a national fest",
    description: "The dance crew placed first among 40 colleges with a routine built on campus.",
    image_url: "/images/home/closing-ceremony.jpg",
    achievement_date: "2026-09-02T00:00:00.000Z",
  },
  {
    id: 4,
    council_id: 2,
    council_name: "Academic Council",
    council_color: "#a66a00",
    title: "Students publish research at an international conference",
    description: "Three second-year students presented their paper on low-power edge inference.",
    image_url: "/images/home/trophy-trio.jpg",
    achievement_date: "2026-07-22T00:00:00.000Z",
  },
  {
    id: 5,
    council_id: 5,
    council_name: "Outreach and Alumni Council",
    council_color: "#6b3fa0",
    title: "Alumni mentorship reaches 500 students",
    description: "Students were matched with alumni mentors across 30 companies.",
    image_url: "/images/home/campus-group.jpg",
    achievement_date: "2026-06-18T00:00:00.000Z",
  },
  {
    id: 6,
    council_id: 1,
    council_name: "Science and Technology Council",
    council_color: "#1f7a4d",
    title: "Rover team qualifies for an international challenge",
    description: "The rover team cleared the design review and will compete abroad next summer.",
    image_url: "/images/home/tech-meet.jpg",
    achievement_date: "2026-05-09T00:00:00.000Z",
  },
  {
    id: 7,
    council_id: 3,
    council_name: "Sports Council",
    council_color: "#1e6fb8",
    title: "Chess team wins the zonal championship",
    description: "Our chess team went unbeaten across seven rounds to take the zonal title.",
    image_url: "/images/home/trophy-group.jpg",
    achievement_date: "2026-04-14T00:00:00.000Z",
  },
  {
    id: 8,
    council_id: 4,
    council_name: "Cultural Council",
    council_color: "#b33a3a",
    title: "Dramatics club tops a national theatre festival",
    description: "The club's original play won best production and best script.",
    image_url: "/images/home/closing-ceremony.jpg",
    achievement_date: "2026-03-02T00:00:00.000Z",
  },
];

// Placeholder cards fill the timeline while the DB has fewer than MIN_CARDS rows.
// Set SHOW_PLACEHOLDERS to false once real achievements are posted.
const SHOW_PLACEHOLDERS = true;
const MIN_CARDS = 6;

const CARD_COLORS = ["#1f7a4d", "#1e6fb8", "#b33a3a", "#a66a00", "#6b3fa0", "#164da0"];
const FALLBACK_PHOTOS = [
  "/images/home/trophy-lift.jpg",
  "/images/home/team-trophy.jpg",
  "/images/home/trophy-group.jpg",
  "/images/home/trophy-trio.jpg",
  "/images/home/campus-group.jpg",
];
const MAX_CARDS = 8;
const GAP = 40; // px between cards, matches gap-10

const toDate = (value) => {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
};
const monthLabel = (d) =>
  d?.toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

// Timeline scroller (Figma "Achievements option C"): a horizontal timeline of
// cards. Clicking a card highlights it (it grows, lifts and its node lights up)
// without moving the track; only the arrow buttons slide the track left/right.
const LatestAchievements = ({ achievements = [] }) => {
  const real = Array.isArray(achievements) ? achievements : [];
  const source =
    real.length === 0
      ? dummyAchievements
      : SHOW_PLACEHOLDERS
        ? [...real, ...dummyAchievements.slice(0, Math.max(0, MIN_CARDS - real.length)).map((a) => ({ ...a, id: `sample-${a.id}` }))]
        : real;
  const items = source.slice(0, MAX_CARDS);
  const n = items.length;

  const reduce = useReducedMotion();
  const [active, setActive] = useState(0); // highlighted card
  const [offset, setOffset] = useState(0); // first visible card, moved by the arrows only
  const [step, setStep] = useState(420);
  const [maxIndex, setMaxIndex] = useState(Math.max(n - 1, 0));
  const viewport = useRef(null);
  const firstCard = useRef(null);
  const x = useMotionValue(0);

  // measure card width + how many cards fit, so the track never scrolls past the last card
  useEffect(() => {
    const measure = () => {
      const card = firstCard.current?.offsetWidth ?? 380;
      const view = viewport.current?.offsetWidth ?? 1200;
      const s = card + GAP;
      setStep(s);
      const fits = Math.max(1, Math.floor((view + GAP) / s));
      setMaxIndex(Math.max(0, n - fits));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [n]);

  const select = useCallback((i) => setActive(Math.min(Math.max(i, 0), n - 1)), [n]);
  const slide = useCallback((i) => setOffset(Math.min(Math.max(i, 0), maxIndex)), [maxIndex]);

  // keep the offset valid when the window is resized
  useEffect(() => {
    setOffset((o) => Math.min(o, maxIndex));
  }, [maxIndex]);

  // glide the track smoothly when the arrows change the offset
  useEffect(() => {
    const controls = animate(
      x,
      -offset * step,
      reduce ? { duration: 0 } : { duration: 0.8, ease: [0.45, 0, 0.55, 1] },
    );
    return () => controls.stop();
  }, [offset, step, reduce, x]);

  return (
    <section aria-labelledby="achievements-heading" className="w-full overflow-hidden bg-white py-16 text-ink md:py-24">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading id="achievements-heading" eyebrow="Recognition" title="Latest achievements" />
          {n > 1 && (
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => slide(offset - 1)}
                disabled={offset === 0}
                aria-label="Previous achievement"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-navy transition-colors hover:border-brand hover:text-brand disabled:opacity-35"
              >
                <FaArrowLeft size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => slide(offset + 1)}
                disabled={offset >= maxIndex}
                aria-label="Next achievement"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white transition-colors hover:bg-brand disabled:opacity-35"
              >
                <FaArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {n > 0 ? (
          <div
            ref={viewport}
            className="relative -mx-4 mt-6 overflow-hidden px-4 pt-12 sm:-mx-6 sm:px-6"
          >
            <motion.ol style={{ x }} className="relative flex gap-10 pb-24">
              {/* the timeline line runs under every card */}
              <span aria-hidden="true" className="pointer-events-none absolute left-0 top-[calc(100%-3.8rem)] h-0.5 w-[200vw] bg-line" />
              {items.map((a, i) => {
                const isActive = i === active;
                const color = a.council_color || CARD_COLORS[i % CARD_COLORS.length];
                const date = toDate(a.achievement_date);
                const photo = a.image_url || FALLBACK_PHOTOS[i % FALLBACK_PHOTOS.length];
                return (
                  <li key={a.id ?? i} ref={i === 0 ? firstCard : undefined} className="relative w-[19rem] shrink-0 sm:w-[23.75rem]">
                    <motion.div
                      animate={{ y: isActive ? -16 : 0, scale: isActive ? 1.06 : 1 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      onClick={() => select(i)}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isActive}
                      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), select(i))}
                      className={`relative cursor-pointer overflow-hidden rounded-[24px] border bg-white transition-[box-shadow,border-color] duration-300 ${
                        isActive ? "shadow-[0_24px_44px_-20px_rgba(7,35,75,0.35)]" : "border-line shadow-[0_8px_18px_-14px_rgba(7,35,75,0.25)]"
                      }`}
                      style={{
                        transformOrigin: "50% 100%",
                        zIndex: isActive ? 1 : 0,
                        ...(isActive ? { borderColor: color, borderWidth: 2 } : null),
                      }}
                    >
                      <img src={photo} alt="" loading="lazy" draggable={false} className="h-44 w-full object-cover" />
                      <div className="p-6">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em]"
                          style={{ color, backgroundColor: `${color}1a` }}
                        >
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
                          {a.council_name || "Gymkhana"}
                        </span>
                        <h3 className="mt-3 line-clamp-2 text-xl font-bold leading-snug text-navy">{a.title}</h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{a.description}</p>
                        <Link
                          href={a.council_id ? `/councils/${a.council_id}` : "/#councils"}
                          tabIndex={isActive ? 0 : -1}
                          className="text-link mt-3 text-[13px]"
                          draggable={false}
                        >
                          Read story <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </motion.div>

                    {/* stem, node and date on the timeline */}
                    <span aria-hidden="true" className="absolute left-1/2 top-full h-7 w-0.5 -translate-x-1/2" style={{ backgroundColor: isActive ? color : "#d4e3f4" }} />
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: isActive ? 1.35 : 1 }}
                      className="absolute left-1/2 top-[calc(100%+1.75rem)] -ml-2 h-4 w-4 rounded-full border-[3px] bg-white"
                      style={{ borderColor: color, backgroundColor: isActive ? color : "#fff" }}
                    />
                    {date && (
                      <time
                        dateTime={date.toISOString()}
                        className="absolute left-1/2 top-[calc(100%+3.4rem)] -translate-x-1/2 whitespace-nowrap text-[13px] font-bold"
                        style={{ color: isActive ? color : "#476381" }}
                      >
                        {monthLabel(date)}
                      </time>
                    )}
                  </li>
                );
              })}
            </motion.ol>
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 -right-6 w-24 bg-gradient-to-l from-white to-transparent sm:w-40" />
          </div>
        ) : (
          <div className="card mt-10 flex flex-col items-center px-6 py-16 text-center">
            <FaTrophy className="mb-4 text-3xl text-brand" aria-hidden="true" />
            <h3 className="text-lg font-bold">New achievements are on the way</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted">Council highlights will appear here as they are shared.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default LatestAchievements;
