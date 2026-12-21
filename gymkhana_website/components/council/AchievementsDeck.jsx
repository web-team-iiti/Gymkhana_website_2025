"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaTrophy } from "react-icons/fa";

const fmt = (d, opts = { month: "long", year: "numeric" }) =>
  d ? new Date(d).toLocaleDateString("en-IN", opts) : "";
const year = (d) => (d ? new Date(d).getFullYear() : "");

// Fan layout for 1, 2 or 3 cards: x offset (px), rotation (deg)
const FANS = {
  1: [{ x: 0, r: 0 }],
  2: [
    { x: -170, r: -4 },
    { x: 170, r: 4 },
  ],
  3: [
    { x: -330, r: -6 },
    { x: 0, r: 0 },
    { x: 330, r: 6 },
  ],
};

function Card({ ach, accent, className = "" }) {
  return (
    <article className={`overflow-hidden rounded-2xl border border-line bg-white shadow-lg ${className}`}>
      <div className="relative aspect-[16/10] w-full bg-pale">
        {ach.image_url ? (
          <img src={ach.image_url} alt="" className={ach.sample ? "h-full w-full bg-white object-contain p-6" : "h-full w-full object-cover"} />
        ) : (
          <div className="flex h-full w-full items-center justify-center" style={{ color: accent }}>
            <FaTrophy className="text-4xl opacity-60" />
          </div>
        )}
        {ach.date && (
          <span
            className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold text-white"
            style={{ backgroundColor: accent }}
          >
            {year(ach.date)}
          </span>
        )}
      </div>
      <div className="p-5 text-left">
        <p className="text-xs font-medium text-muted">{fmt(ach.date)}</p>
        <h3 className="mt-1 text-lg font-bold leading-snug text-ink">{ach.title}</h3>
        {ach.description && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{ach.description}</p>}
      </div>
    </article>
  );
}

export default function AchievementsDeck({ achievements = [], accent = "#164da0" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  const [front, setFront] = useState(null);

  const top = achievements.slice(0, 3);
  const rest = achievements.slice(3);
  const fan = FANS[top.length] || [];
  const open = inView || reduce;

  return (
    <section className="bg-white py-14 md:py-20">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow" style={{ color: accent }}>
              Track record
            </p>
            <h2 className="mt-1 text-2xl font-bold text-navy sm:text-3xl">Key achievements</h2>
          </div>
          {achievements.length > 0 && (
            <p className="text-sm text-muted">
              {achievements.length} achievement{achievements.length === 1 ? "" : "s"}, latest first
            </p>
          )}
        </div>

        {achievements.length === 0 ? (
          <div className="mt-10 rounded-2xl border-2 border-dashed border-line bg-pale px-6 py-16 text-center">
            <FaTrophy className="mx-auto text-4xl" style={{ color: accent }} />
            <h3 className="mt-4 text-lg font-bold text-ink">No achievements yet</h3>
            <p className="mt-1 text-sm text-muted">This council&apos;s achievements will be added soon.</p>
          </div>
        ) : (
          <>
            {/* Desktop: the deck starts stacked and fans out when it scrolls into view */}
            <div ref={ref} className="relative mx-auto mt-12 hidden h-[400px] max-w-6xl md:block">
              {top.map((ach, i) => {
                const f = fan[i];
                const stackIdx = i; // older cards sit lower in the stack
                // Stacked: latest card on top. Fanned: centre card on top, hovered card above all.
                const z =
                  front === i ? 30 : open ? 10 + (top.length - Math.abs(i - (top.length - 1) / 2)) : 10 + (top.length - i);
                return (
                  <motion.div
                    key={ach.id}
                    className="absolute left-1/2 top-0 w-[300px] cursor-pointer"
                    style={{ marginLeft: -150, zIndex: z }}
                    initial={false}
                    animate={
                      open
                        ? { x: f.x, rotate: f.r, y: front === i ? -14 : 0, scale: front === i ? 1.04 : 1 }
                        : { x: stackIdx * 6, rotate: (stackIdx - 1) * 3, y: stackIdx * 6, scale: 1 }
                    }
                    transition={{ type: "spring", stiffness: 160, damping: 20, delay: open && front === null ? i * 0.08 : 0 }}
                    onHoverStart={() => setFront(i)}
                    onHoverEnd={() => setFront(null)}
                    onFocus={() => setFront(i)}
                    onBlur={() => setFront(null)}
                    tabIndex={0}
                  >
                    <Card ach={ach} accent={accent} />
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile: a simple list */}
            <div className="mt-8 grid gap-5 md:hidden">
              {top.map((ach) => (
                <Card key={ach.id} ach={ach} accent={accent} className="shadow-sm" />
              ))}
            </div>

            {rest.length > 0 && (
              <div className="mt-12">
                <h3 className="text-lg font-bold text-ink">Earlier achievements</h3>
                <ul className="mt-4 divide-y divide-line rounded-2xl border border-line">
                  {rest.map((ach) => (
                    <li key={ach.id} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-6">
                      <span className="w-28 shrink-0 text-sm font-semibold" style={{ color: accent }}>
                        {fmt(ach.date, { month: "short", year: "numeric" })}
                      </span>
                      <div>
                        <p className="font-semibold text-ink">{ach.title}</p>
                        {ach.description && <p className="mt-0.5 line-clamp-2 text-sm text-muted">{ach.description}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
