"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";

// Full-screen hero: muted looping campus reel behind the overlaid header.
// It always autoplays and loops (no play/pause control); the poster image
// shows while the MP4 loads or if the browser blocks autoplay.
const VIDEO_SRC = "/videos/hero-reel.mp4";
const POSTER_SRC = "/videos/hero-reel-poster.jpg";

export default function HomeHero({ stats = [] }) {
  const reduce = useReducedMotion();

  const fade = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section className="relative isolate flex min-h-[100svh] w-full items-end overflow-hidden bg-navy text-white md:min-h-[56rem] lg:min-h-screen">
      {/* Background reel */}
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        src={VIDEO_SRC}
        poster={POSTER_SRC}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      {/* Light navy tint for contrast + darker scrim under the header */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/25" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-navy/60 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-navy/75 via-navy/30 to-transparent" />

      <div className="container-site pb-10 pt-60 md:pb-12">
        <div className="max-w-[45rem]">
          <motion.p {...fade(0.05)} className="eyebrow text-white/90">
            IIT Indore <span aria-hidden="true">·</span> Students&apos; Gymkhana
          </motion.p>
          <motion.h1
            {...fade(0.15)}
            className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-[3.75rem] md:leading-[4.8rem]"
          >
            Clubs, councils and campus life at IIT Indore
          </motion.h1>
          <motion.p {...fade(0.3)} className="mt-4 max-w-[37.5rem] text-base leading-7 text-white/90 md:text-[1.2rem] md:leading-[1.9rem]">
            The student body bringing campus communities, events and initiatives
            together. Find a club, follow the councils and see what is on this week.
          </motion.p>
          <motion.div {...fade(0.45)} className="mt-5 flex flex-wrap gap-3">
            <Link href="/#clubs" className="btn btn-secondary border-white">
              Explore clubs <span aria-hidden="true">→</span>
            </Link>
            <Link href="/#events" className="btn btn-primary">
              Upcoming events <span aria-hidden="true">→</span>
            </Link>
          </motion.div>
        </div>

        <div className="mt-16 flex md:mt-24 md:justify-end">

          {stats.length > 0 && (
            <dl className="flex items-start drop-shadow-[0_2px_12px_rgba(7,35,75,0.5)]">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex flex-col ${i > 0 ? "ml-4 border-l border-white/35 pl-4 sm:ml-10 sm:pl-10" : ""}`}
                >
                  <dt className="order-2 mt-2 max-w-[9.5rem] text-[11px] sm:max-w-none font-semibold uppercase tracking-[0.12em] text-white/75 sm:text-xs">
                    {s.label}
                  </dt>
                  <dd className="order-1 text-3xl font-bold leading-none sm:text-5xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
