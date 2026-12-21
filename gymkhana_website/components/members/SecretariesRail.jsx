"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { IoChevronBack, IoChevronForward, IoMailOutline, IoLogoLinkedin } from "react-icons/io5";

// Figma "Secretaries grid" option D: a portrait rail with soft edge fades that
// steps three cards to the left every few seconds. It pauses on hover or focus,
// and the arrows step it by three cards too.
export default function SecretariesRail({ people }) {
  const ref = useRef(null);
  const paused = useRef(false);
  const [, force] = useState(0);
  const reduce = useReducedMotion();
  const loop = [...people, ...people, ...people];

  // Every few seconds the rail jumps three cards to the left, then rests.
  // It is a quick step, not a continuous drift, so each group of faces can be read.
  const STEP_CARDS = 3;
  const REST_MS = 3000;
  const glide = (el, to, ms = 900) => {
    const from = el.scrollLeft;
    const start = performance.now();
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const tick = (now) => {
      const t = Math.min(1, (now - start) / ms);
      el.scrollLeft = from + (to - from) * ease(t);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const cardWidth = (el) => {
    const card = el.querySelector("[data-card]");
    return card ? card.getBoundingClientRect().width + 24 : 284;
  };
  const step = (dir) => {
    const el = ref.current;
    if (!el) return;
    const half = el.scrollWidth / 3; // width of one full set of cards
    if (dir > 0 && el.scrollLeft >= half - 1) el.scrollLeft -= half;
    if (dir < 0 && el.scrollLeft < cardWidth(el) * STEP_CARDS) el.scrollLeft += half;
    const target = el.scrollLeft + dir * cardWidth(el) * STEP_CARDS;
    if (reduce) el.scrollLeft = target;
    else glide(el, target);
  };

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      if (!paused.current) step(1);
    }, REST_MS);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  const nudge = (dir) => step(dir);

  const hold = (v) => () => {
    paused.current = v;
    force((n) => n + 1);
  };

  return (
    <div className="relative" onMouseEnter={hold(true)} onMouseLeave={hold(false)} onFocusCapture={hold(true)} onBlurCapture={hold(false)}>
      <div
        ref={ref}
        className="flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)" }}
      >
        {loop.map((p, i) => (
          <article
            key={`${p.email || p.name}-${i}`}
            data-card
            aria-hidden={i >= people.length ? "true" : undefined}
            className="group relative w-[240px] flex-shrink-0 overflow-hidden rounded-xl border border-line bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:w-[260px]"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-placeholder">
              {p.img && <Image src={p.img} alt={p.name} fill sizes="260px" unoptimized={/^https?:\/\//i.test(p.img)} className="object-cover transition duration-700 group-hover:scale-105" />}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy/85 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-[#fff]">
                <p className="text-lg font-semibold leading-tight">{p.name}</p>
                <p className="mt-0.5 text-xs text-[#fff]/80">{p.role || "General Secretary"}</p>
              </div>
            </div>
            <span className={`block h-1 w-full ${p.tone} origin-left scale-x-50 transition duration-500 group-hover:scale-x-100`} />
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <p className="text-sm font-medium text-ink leading-snug">{p.org}</p>
              <div className="flex shrink-0 gap-1.5">
                {p.email && <a tabIndex={i >= people.length ? -1 : 0} href={`mailto:${p.email}`} aria-label={`Email ${p.name}`} className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition hover:border-brand hover:text-brand">
                  <IoMailOutline />
                </a>}
                {p.linkedin && <a tabIndex={i >= people.length ? -1 : 0} href={p.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on LinkedIn`} className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition hover:border-brand hover:text-brand">
                  <IoLogoLinkedin />
                </a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm text-muted">{paused.current ? "Paused" : "Hover to pause"} · {people.length} portfolios</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => nudge(-1)} aria-label="Previous" className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink transition hover:border-brand hover:text-brand active:scale-95">
            <IoChevronBack />
          </button>
          <button type="button" onClick={() => nudge(1)} aria-label="Next" className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink transition hover:border-brand hover:text-brand active:scale-95">
            <IoChevronForward />
          </button>
        </div>
      </div>
    </div>
  );
}
