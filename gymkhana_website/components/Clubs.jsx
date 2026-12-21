"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { clubs as defaultClubs, CATEGORY_HREF } from "@/data/clubs";

// ------------------------------------------------------
// Config
// ------------------------------------------------------
const CATS = {
  TECHNICAL: { label: "Technical", accent: "#1f7a4d", onDark: "#7be0a8" },
  CULTURAL: { label: "Cultural", accent: "#b33a3a", onDark: "#ff9c9c" },
  SPORTS: { label: "Sports", accent: "#1e6fb8", onDark: "#8cc4ff" },
};
const ORDER = ["TECHNICAL", "CULTURAL", "SPORTS"];
const SPOTLIGHT_MS = 3000; // time each club stays on the stage
const STAGE_FADE = 1.1; // seconds for the crossfade between two clubs
const UP_NEXT = 5; // rows in the "Up next" list
const PREVIEW = 3; // club names shown in a closed council column

// Photos for the council columns (stills from the hero reel for now).
const COLUMN_PHOTO = {
  TECHNICAL: "/images/home/tech-meet.jpg",
  CULTURAL: "/images/home/closing-ceremony.jpg",
  SPORTS: "/images/home/campus-group.jpg",
};

// Interleave the categories so "All" rotates Technical, Cultural, Sports, ...
const interleave = (allClubs) => {
  const lists = ORDER.map((tag) => allClubs.filter((c) => c.tag === tag));
  const out = [];
  for (let i = 0; i < Math.max(...lists.map((l) => l.length)); i++) {
    lists.forEach((l) => l[i] && out.push(l[i]));
  }
  return out;
};

// ------------------------------------------------------
// PART 1: Spotlight stage (Figma "Clubs option D")
// ------------------------------------------------------
const StageArt = ({ club }) => (
  <>
    {/* club images are mostly logos, so the logo is blown up and blurred as a backdrop */}
    <img
      src={club.imageUrl}
      alt=""
      aria-hidden="true"
      className="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-2xl"
    />
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{
        background: `linear-gradient(135deg, ${CATS[club.tag].accent}cc 0%, #07234be6 55%, #041833f5 100%)`,
      }}
    />
  </>
);

const ClubSpotlight = ({ allClubs }) => {
  const reduce = useReducedMotion();
  const ALL_ROTATION = useMemo(() => interleave(allClubs), [allClubs]);
  const [filter, setFilter] = useState("ALL");
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0); // bumps when the timer restarts, so the bar restarts too

  const list =
    filter === "ALL" ? ALL_ROTATION : allClubs.filter((c) => c.tag === filter);
  const n = list.length;
  const club = list[index % n];
  const cat = CATS[club.tag];

  const go = useCallback((i) => setIndex(((i % n) + n) % n), [n]);

  // auto-advance every SPOTLIGHT_MS; only hovering the stage pauses it
  useEffect(() => {
    if (reduce || paused) return undefined;
    setCycle((c) => c + 1);
    const t = setTimeout(() => go(index + 1), SPOTLIGHT_MS);
    return () => clearTimeout(t);
  }, [index, paused, reduce, go, filter]);

  const upNext = Array.from({ length: Math.min(UP_NEXT, n) }, (_, k) => ({
    club: list[(index + k) % n],
    pos: (index + k) % n,
    k,
  }));

  return (
    <section
      id="clubs"
      aria-labelledby="clubs-heading"
      className="relative scroll-mt-12 overflow-hidden bg-[#041833] py-16 text-white md:py-20"
    >
      {/* accent glow follows the council of the club on stage */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: cat.accent }}
        transition={{ duration: 0.8 }}
        className="pointer-events-none absolute -left-40 bottom-0 h-[28rem] w-[40rem] rounded-full opacity-35 blur-[140px]"
      />

      <div className="container-site relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-2 text-[#bcd5f4]">Club spotlight</p>
            <h2
              id="clubs-heading"
              className="text-3xl font-bold leading-tight tracking-tight sm:text-[2.3rem] sm:leading-[2.7rem]"
            >
              Explore our clubs
            </h2>
          </div>
          <div
            role="tablist"
            aria-label="Club category"
            className="flex flex-wrap gap-1 rounded-full border border-white/15 bg-white/5 p-1"
          >
            {["ALL", ...ORDER].map((tag) => {
              const selected = filter === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setFilter(tag);
                    setIndex(0);
                  }}
                  className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                    selected ? "bg-white text-navy" : "text-[#bcd5f4] hover:text-white"
                  }`}
                >
                  {tag === "ALL" ? "All" : CATS[tag].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_24.75rem]">
          {/* Stage */}
          <div
            className="relative min-h-[28rem] overflow-hidden rounded-[28px] bg-navy sm:min-h-[35rem]"
            aria-live="polite"
            onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
            onPointerLeave={() => setPaused(false)}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={club.id}
                initial={reduce ? false : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.99 }}
                transition={{ duration: STAGE_FADE, ease: [0.45, 0, 0.55, 1] }}
                className="absolute inset-0"
              >
                <StageArt club={club} />
                <div className="absolute right-6 top-6 h-28 w-28 overflow-hidden rounded-full border-4 border-white/80 bg-white shadow-xl sm:right-10 sm:top-10 sm:h-44 sm:w-44">
                  <img
                    src={club.imageUrl}
                    alt={`${club.name} logo`}
                    className="h-full w-full object-contain p-3"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
                  <span
                    className="inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white"
                    style={{ backgroundColor: cat.accent }}
                  >
                    {cat.label}
                  </span>
                  <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-[3.1rem]">
                    {club.name}
                  </h3>
                  <p className="mt-3 line-clamp-3 max-w-xl text-[15px] leading-6 text-[#bcd5f4] sm:text-base">
                    {club.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href={CATEGORY_HREF[club.tag]}
                      className="btn rounded-full bg-white !px-5 text-sm text-navy hover:bg-pale"
                    >
                      Visit club <span aria-hidden="true">→</span>
                    </Link>
                    <Link
                      href={CATEGORY_HREF[club.tag]}
                      className="btn rounded-full border border-white/70 !px-5 text-sm text-white hover:bg-white/10"
                    >
                      All {cat.label.toLowerCase()} clubs
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Up next */}
          <div>
            <p className="eyebrow mb-3 px-1 text-[#bcd5f4]">Up next</p>
            <ul className="grid gap-3">
              {upNext.map(({ club: c, pos, k }) => {
                const active = k === 0;
                const cc = CATS[c.tag];
                return (
                  <li key={`${c.id}-${k}`}>
                    <button
                      type="button"
                      onClick={() => go(pos)}
                      aria-current={active ? "true" : undefined}
                      className={`relative flex w-full items-center gap-4 overflow-hidden rounded-[18px] border p-3 text-left transition-colors ${
                        active
                          ? "border-white/25 bg-white/10"
                          : "border-white/5 bg-white/[0.03] hover:bg-white/[0.07]"
                      }`}
                    >
                      <span className="h-16 w-16 shrink-0 overflow-hidden rounded-[14px] bg-white">
                        <img src={c.imageUrl} alt="" loading="lazy" className="h-full w-full object-contain p-1.5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[17px] font-semibold">{c.name}</span>
                        <span className="block text-[13px] font-medium" style={{ color: cc.onDark }}>
                          {cc.label}
                        </span>
                        {/* progress line under the name: fills while this club is on the stage */}
                        <span aria-hidden="true" className="mt-2 block h-[3px] w-full overflow-hidden rounded-full bg-white/15">
                          {active && (
                            <motion.span
                              key={`${club.id}-${cycle}`}
                              className="block h-full origin-left rounded-full"
                              style={{ backgroundColor: cc.onDark }}
                              initial={{ scaleX: reduce ? 1 : 0 }}
                              animate={{ scaleX: paused || reduce ? undefined : 1 }}
                              transition={{ duration: reduce ? 0 : SPOTLIGHT_MS / 1000, ease: "linear" }}
                            />
                          )}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex items-center justify-between px-1 text-xs text-[#bcd5f4]">
              <span>
                {String((index % n) + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </span>
              <div className="flex gap-2">
                <button type="button" aria-label="Previous club" onClick={() => go(index - 1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:bg-white/10">
                  <span aria-hidden="true">←</span>
                </button>
                <button type="button" aria-label="Next club" onClick={() => go(index + 1)} className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy hover:bg-pale">
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ------------------------------------------------------
// PART 2: Find your club, council columns (Figma "Find club option E")
// ------------------------------------------------------
const CouncilColumns = ({ allClubs }) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(null);

  return (
    <section aria-labelledby="find-club-heading" className="bg-white py-16 text-ink md:py-20">
      <div className="container-site">
        <p className="eyebrow mb-2 text-brand">Club directory</p>
        <h2 id="find-club-heading" className="text-3xl font-bold leading-tight tracking-tight sm:text-[2.3rem] sm:leading-[2.7rem]">
          Find your club
        </h2>
        <p className="mt-3 text-sm text-muted sm:text-base">
          Three councils, {allClubs.length} clubs. Hover or tap a column to open its full list.
        </p>

        <div
          className="mt-8 flex flex-col gap-4 lg:h-[34rem] lg:flex-row"
          onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
        >
          {ORDER.map((tag) => {
            const cat = CATS[tag];
            const list = allClubs.filter((c) => c.tag === tag);
            const isOpen = open === tag;
            return (
              <motion.div
                key={tag}
                onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(tag)}
                onFocusCapture={() => setOpen(tag)}
                // flex-grow is animated with CSS (not a motion layout animation),
                // so the text inside never stretches while the column widens
                style={{
                  flexGrow: isOpen ? 2.1 : 1,
                  flexBasis: 0,
                  transition: reduce ? undefined : "flex-grow 650ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="relative min-h-[20rem] overflow-hidden rounded-[28px] bg-navy text-white"
              >
                <img src={COLUMN_PHOTO[tag]} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(180deg, ${cat.accent}8c 0%, #041833f2 75%)` }}
                />
                <div className="relative flex h-full flex-col p-7">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : tag)}
                    className="text-left"
                  >
                    <span className={`block font-extrabold leading-none tracking-tighter transition-[font-size] duration-500 ${isOpen ? "text-7xl sm:text-8xl" : "text-6xl sm:text-7xl"}`}>
                      {list.length}
                    </span>
                    <span className="mt-3 block text-2xl font-bold">{cat.label} clubs</span>
                  </button>

                  <div className="mt-auto pt-6">
                    {/* the club list rises from the bottom edge of the card */}
                    <AnimatePresence mode="wait" initial={false}>
                      {isOpen ? (
                        <motion.div
                          key="open"
                          initial={reduce ? false : { opacity: 0, y: 120 }}
                          animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] } }}
                          exit={reduce ? undefined : { opacity: 0, y: 60, transition: { duration: 0.2, ease: "easeIn" } }}
                        >
                          <ul className="grid max-h-64 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
                            {list.map((c) => (
                              <li key={c.id}>
                                <Link
                                  href={CATEGORY_HREF[tag]}
                                  className="flex items-center justify-between gap-2 rounded-xl bg-white/15 px-3.5 py-2.5 text-sm font-semibold transition-colors hover:bg-white hover:text-navy"
                                >
                                  <span className="truncate">{c.name}</span>
                                  <span aria-hidden="true">→</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <Link href={CATEGORY_HREF[tag]} className="btn mt-5 rounded-full bg-white text-sm text-navy hover:bg-pale">
                            View all {list.length} {cat.label.toLowerCase()} clubs <span aria-hidden="true">→</span>
                          </Link>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="closed"
                          initial={reduce ? false : { opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } }}
                          exit={reduce ? undefined : { opacity: 0, y: 16, transition: { duration: 0.15 } }}
                        >
                          <ul className="space-y-1.5 text-[15px] font-medium text-[#bcd5f4]">
                            {list.slice(0, PREVIEW).map((c) => (
                              <li key={c.id} className="truncate">{c.name}</li>
                            ))}
                          </ul>
                          {list.length > PREVIEW && (
                            <p className="mt-4 text-[13px] font-semibold text-white/80">+ {list.length - PREVIEW} more</p>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ------------------------------------------------------
// Page
// ------------------------------------------------------
// clubs: from the database (see config/directory.js); defaults to data/clubs.js.
const DiscoverClubsPage = ({ clubs }) => {
  const allClubs = clubs && clubs.length > 0 ? clubs : defaultClubs;
  return (
    <>
      <ClubSpotlight allClubs={allClubs} />
      <CouncilColumns allClubs={allClubs} />
    </>
  );
};

export default DiscoverClubsPage;
