"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, motion, useInView } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";

// Events page banner, Figma "Events banner · option E (centred title + live stats)".
// Plays once when it scrolls into view: the underline draws from the centre,
// then the three stats rise 24px and fade in (120ms stagger) while they count up.

const EASE = [0.16, 1, 0.3, 1];

function CountUp({ value, start, delay = 0 }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!start) return undefined;
    if (reduce) {
      setN(value);
      return undefined;
    }
    const controls = animate(0, value, {
      duration: 1.2,
      delay,
      ease: EASE,
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [start, value, delay, reduce]);

  return <>{n}</>;
}

export default function EventsHero({ stats }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();

  const items = [
    { value: stats.upcoming, label: "Upcoming events", color: "var(--color-brand)" },
    { value: stats.councils, label: "Councils hosting", color: "var(--color-snt)" },
    { value: stats.week, label: "Happening this week", color: "var(--color-cult)" },
  ];

  return (
    <section ref={ref} className="border-b border-line bg-gradient-to-b from-pale to-white">
      <div className="container-site py-12 text-center md:py-16">
        <nav aria-label="Breadcrumb" className="text-xs tracking-wide text-muted">
          <ol className="flex items-center justify-center gap-2 uppercase">
            <li>
              <Link href="/" className="hover:text-brand">Home</Link>
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              <span aria-current="page">Events</span>
            </li>
          </ol>
        </nav>

        <p className="eyebrow mt-5 text-brand">Students&apos; Gymkhana</p>
        <h1 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl md:text-[3.75rem] md:leading-[4.8rem]">
          Gymkhana events
        </h1>
        <motion.span
          aria-hidden="true"
          className="mx-auto mt-3 block h-1 w-[140px] origin-center rounded-full bg-brand"
          initial={reduce ? false : { scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : undefined}
          transition={{ duration: 0.6, ease: EASE }}
        />
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-[1.9rem] text-muted md:text-[1.2rem]">
          Explore the latest sports, cultural and technical events across the campus.
        </p>

        <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-3">
          {items.map((it, i) => (
            <motion.li
              key={it.label}
              className={`px-2 sm:px-6 ${i ? "border-l border-line" : ""}`}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, delay: 0.45 + i * 0.12, ease: EASE }}
            >
              <p className="text-4xl font-extrabold leading-none tabular-nums sm:text-[3.4rem]" style={{ color: it.color }}>
                <CountUp value={it.value} start={inView} delay={0.45 + i * 0.12} />
              </p>
              <p className="mt-3 text-xs font-medium text-muted sm:text-sm">{it.label}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
