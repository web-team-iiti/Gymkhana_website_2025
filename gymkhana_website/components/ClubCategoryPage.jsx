"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaChevronLeft, FaChevronRight, FaInstagram, FaLinkedin, FaCheck, FaArrowRight } from "react-icons/fa";

// Shared layout for /club/technical, /club/cultural and /club/sports.
// Picked Figma options:
//   Banner        → "Clubs banner · E (photo collage)"
//   Category tabs → "Category tabs · C (category cards as tabs)"
//   Club cards    → "Club cards · E (cover-flow carousel)" + the hover reveal from C
//   Club heads    → "Club heads · B (hover-linked panel)"
const TABS = [
  { key: "technical", label: "Technical", href: "/club/technical", council: "Science and Technology Council", color: "#1f7a4d", logo: "/snt.jpg" },
  { key: "cultural", label: "Cultural", href: "/club/cultural", council: "Cultural Council", color: "#b33a3a", logo: "/cult.jpg" },
  { key: "sports", label: "Sports", href: "/club/sports", council: "Sports Council", color: "#1e6fb8", logo: "/gym.jpg" },
];

const NAVY = "#07234b";
// Slow, even glide for the carousel (auto-play, arrows and club-head hover).
const GLIDE = { duration: 1, ease: [0.45, 0, 0.55, 1] };
const AUTOPLAY_MS = 3000; // next club every 3 seconds

const STOP = new Set(["club", "the", "of", "and", "-", "&", "team", "society"]);
const tokens = (text = "") =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w));

// Loose match between a club name and the "club" field of a head.
const matches = (clubName, headClub) => {
  const clubWords = tokens(clubName);
  const headWords = tokens(headClub);
  return headWords.some((w) => clubWords.some((c) => c.startsWith(w) || w.startsWith(c)));
};

// ---------------------------------------------------------------- Banner (E)
function Banner({ tab, title, intro, clubs, headCount }) {
  const reduce = useReducedMotion();
  const withLogo = clubs.filter((c) => c.logo);
  const picks = [withLogo[0], withLogo[Math.floor(withLogo.length / 2)], withLogo[withLogo.length - 1]].filter(Boolean);
  const prints = [
    { className: "left-0 top-10 -rotate-6", z: 10 },
    { className: "right-0 top-0 rotate-[5deg]", z: 20 },
    { className: "left-[22%] top-[150px] -rotate-1", z: 30 },
  ];

  return (
    <section className="relative overflow-hidden border-b border-line" style={{ background: `linear-gradient(110deg, ${tab.color}12 0%, #ffffff 55%)` }}>
      <div className="container-site grid items-center gap-10 py-12 md:py-14 lg:grid-cols-[minmax(0,1fr)_520px]">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs tracking-wide text-muted">
            <ol className="flex flex-wrap items-center gap-2 uppercase">
              <li><Link href="/" className="hover:text-brand">Home</Link></li>
              <li className="flex items-center gap-2"><span aria-hidden="true">/</span><Link href="/#clubs" className="hover:text-brand">Clubs</Link></li>
              <li className="flex items-center gap-2"><span aria-hidden="true">/</span><span aria-current="page">{tab.label}</span></li>
            </ol>
          </nav>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl md:text-[3.55rem] md:leading-[4.1rem]">{title}</h1>
          {intro && <p className="mt-4 max-w-2xl text-lg leading-[1.9rem] text-muted md:text-[1.2rem]">{intro}</p>}
          <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4">
            <div>
              <dt className="sr-only">Clubs</dt>
              <dd className="text-4xl font-extrabold leading-none" style={{ color: tab.color }}>{clubs.length}</dd>
              <dd className="mt-2 text-sm text-muted">clubs</dd>
            </div>
            <div>
              <dt className="sr-only">Club leads</dt>
              <dd className="text-4xl font-extrabold leading-none" style={{ color: tab.color }}>{headCount}</dd>
              <dd className="mt-2 text-sm text-muted">club leads</dd>
            </div>
            <div className="self-end">
              <dt className="sr-only">Council</dt>
              <dd className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1.5 text-xs font-bold" style={{ borderColor: tab.color, color: tab.color }}>
                <span className="h-2 w-2 rounded-full" style={{ background: tab.color }} aria-hidden="true" />
                {tab.council}
              </dd>
            </div>
          </dl>
        </div>

        {/* Collage of pinned prints (desktop only). Hover straightens a print and brings it to the front. */}
        <div className="relative hidden h-[400px] lg:block" aria-hidden="true">
          {picks.map((club, i) => (
            <motion.figure
              key={club.name}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
              className={`absolute w-[300px] rounded-[4px] bg-white p-2 pb-3 shadow-[0_18px_36px_-18px_rgba(7,35,75,0.55)] transition-transform duration-200 hover:!z-50 hover:rotate-0 hover:scale-[1.03] ${prints[i].className}`}
              style={{ zIndex: prints[i].z }}
            >
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-pale">
                <img src={club.logo} alt="" className="h-full w-full object-contain p-6" loading="lazy" />
              </div>
              <figcaption className="mt-2 px-1 text-[13px] font-semibold text-ink">{club.name}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------- Category tabs (C)
function CategoryCards({ category, count }) {
  return (
    <nav aria-label="Club categories" className="grid gap-3 sm:grid-cols-3">
      {TABS.map((t) => {
        const active = t.key === category;
        return (
          <Link
            key={t.key}
            href={t.href}
            aria-current={active ? "page" : undefined}
            className={`group relative flex items-center gap-4 rounded-[8px] border bg-white p-4 transition-[transform,box-shadow,border-color] duration-200 sm:p-5 ${
              active ? "border-2 shadow-[0_10px_24px_-16px_rgba(7,35,75,0.45)]" : "border-line hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_10px_24px_-18px_rgba(7,35,75,0.45)]"
            }`}
            style={active ? { borderColor: t.color, background: `${t.color}14` } : undefined}
          >
            <img src={t.logo} alt="" className="h-14 w-14 shrink-0 rounded-full border-2 bg-white object-cover" style={{ borderColor: t.color }} />
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-bold leading-tight text-ink">{t.label} clubs</span>
              <span className="mt-1 block text-[13px] leading-5 text-muted">
                {active ? `${count} clubs · ${t.council}` : t.council}
              </span>
            </span>
            {active ? (
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white" style={{ background: t.color }} aria-hidden="true">
                <FaCheck size={12} />
              </span>
            ) : (
              <FaArrowRight className="shrink-0 text-brand transition-transform group-hover:translate-x-1" aria-hidden="true" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

// ----------------------------------------------- Club cards: cover-flow (E + C)
function useCardSize() {
  const [size, setSize] = useState({ w: 300, h: 400, gap: 0.62 });
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setSize(w < 640 ? { w: 240, h: 340, gap: 0.7 } : { w: 300, h: 400, gap: 0.62 });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return size;
}

function CoverFlow({ clubs, active, setActive, outlined, color, onHoverClub }) {
  const reduce = useReducedMotion();
  const { w, h, gap } = useCardSize();
  const n = clubs.length;
  // Wraps around, so the carousel keeps moving right to left forever.
  const go = useCallback((i) => n && setActive(((i % n) + n) % n), [n, setActive]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Clubs"
      className="relative overflow-hidden rounded-[12px] px-4 pb-6 pt-6"
      style={{ background: `radial-gradient(120% 80% at 50% 0%, ${color}55 0%, transparent 60%), linear-gradient(180deg, ${NAVY} 0%, #0b2e5e 100%)` }}
      onKeyDown={onKeyDown}
    >
      <div className="flex items-center justify-between text-white">
        <p className="text-sm font-semibold text-white/80" aria-live="polite">
          {active + 1} / {clubs.length} · {clubs[active]?.name}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(active - 1)}aria-label="Previous club" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-navy disabled:opacity-30">
            <FaChevronLeft size={14} />
          </button>
          <button type="button" onClick={() => go(active + 1)}aria-label="Next club" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-navy disabled:opacity-30">
            <FaChevronRight size={14} />
          </button>
        </div>
      </div>

      <motion.div
        className="relative mt-4 touch-pan-y"
        style={{ height: h + 24, perspective: 1200 }}
        onPanEnd={(_, info) => {
          if (info.offset.x < -50) go(active + 1);
          else if (info.offset.x > 50) go(active - 1);
        }}
      >
        {clubs.map((club, i) => {
          // Shortest way round the loop, so a card always travels the near way.
          let off = i - active;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const abs = Math.abs(off);
          const vis = Math.max(-4, Math.min(4, off)); // far cards wait just off-stage
          const hidden = abs > 2;
          const isActive = off === 0;
          return (
            <motion.div
              key={club.name}
              className="absolute left-1/2 top-3"
              style={{ width: w, height: h, marginLeft: -w / 2, zIndex: 20 - abs, transformStyle: "preserve-3d", pointerEvents: hidden ? "none" : undefined }}
              initial={false}
              animate={{
                x: vis * w * gap,
                scale: 1 - Math.min(abs, 3) * 0.12,
                rotateY: reduce ? 0 : Math.max(-1, Math.min(1, off)) * -25,
                opacity: hidden ? 0 : 1 - abs * 0.3,
              }}
              transition={reduce ? { duration: 0 } : GLIDE}
              aria-hidden={!isActive}
            >
              <article
                tabIndex={isActive ? 0 : -1}
                onClick={() => !isActive && go(i)}
                onMouseEnter={() => isActive && onHoverClub(i)}
                onMouseLeave={() => onHoverClub(null)}
                className={`group relative h-full w-full overflow-hidden rounded-[12px] bg-white shadow-[0_24px_48px_-20px_rgba(0,0,0,0.6)] outline-none ${isActive ? "" : "cursor-pointer"} ${outlined && isActive ? "ring-4" : ""}`}
                style={outlined && isActive ? { "--tw-ring-color": color } : undefined}
              >
                {/* Club photo / logo */}
                <div className="absolute inset-0 flex items-start justify-center bg-white">
                  {club.logo ? (
                    <img
                      src={club.logo}
                      alt={`${club.name} logo`}
                      loading="lazy"
                      className="h-[72%] w-full object-contain p-8 transition-[transform,filter] duration-500 group-hover:scale-105 group-hover:blur-[1px] group-focus-visible:scale-105"
                    />
                  ) : null}
                </div>
                {/* Info panel: name always visible, description slides up on hover (option C) */}
                <div
                  className={`absolute inset-x-0 bottom-0 translate-y-[calc(100%-84px)] p-5 text-white transition-transform duration-300 ease-out ${isActive ? "group-hover:translate-y-0 group-focus-visible:translate-y-0" : ""}`}
                  style={{ background: `linear-gradient(180deg, ${NAVY}d9 0%, ${NAVY}f2 30%, ${NAVY} 100%)` }}
                >
                  <div className="flex h-11 items-center gap-3">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: color }} aria-hidden="true" />
                    <h3 className="line-clamp-2 text-lg font-bold leading-tight">{club.name}</h3>
                  </div>
                  <p className="mt-4 line-clamp-6 text-sm leading-6 text-white/80">{club.description}</p>
                </div>
              </article>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-4 flex flex-wrap justify-center gap-1.5" role="tablist" aria-label="Choose a club">
        {clubs.map((club, i) => (
          <button
            key={club.name}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={club.name}
            onClick={() => go(i)}
            className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-white" : "w-2 bg-white/35 hover:bg-white/60"}`}
          />
        ))}
      </div>
    </section>
  );
}

// ------------------------------------------------- Club heads panel (B)
const Avatar = () => (
  <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-placeholder text-muted">
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="9" r="3.5" />
      <path d="M5 19.5c1.2-3.3 4-5 7-5s5.8 1.7 7 5" />
    </svg>
  </span>
);

function HeadsPanel({ heads, highlighted, clubName, color, councilName, onHoverHead }) {
  const reduce = useReducedMotion();
  const listRef = useRef(null);
  // While the pointer is over the list, don't scroll it: scrolling would slide a
  // different head under the cursor and send the carousel somewhere else.
  const pointerInList = useRef(false);
  const rowRefs = useRef([]);

  // Keep the first highlighted head in view inside the panel (not the page).
  useEffect(() => {
    const first = highlighted[0];
    if (pointerInList.current) return;
    const list = listRef.current;
    const row = rowRefs.current[first];
    if (first === undefined || !list || !row) return;
    const top = row.offsetTop - list.clientHeight / 2 + row.clientHeight / 2;
    list.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
  }, [highlighted, reduce]);

  return (
    <aside aria-labelledby="club-heads-heading" className="lg:sticky lg:top-16 lg:self-start">
      <div className="rounded-[8px] border border-line bg-white p-5 shadow-[0_10px_30px_-22px_rgba(7,35,75,0.5)]">
        <h2 id="club-heads-heading" className="text-[1.35rem] font-bold">Club heads</h2>
        <p className="mt-1.5 text-sm text-muted" aria-live="polite">
          {highlighted.length > 0
            ? `Leading ${clubName}`
            : clubName
              ? `Head details for ${clubName} are coming soon.`
              : "Hover a club to see who leads it."}
        </p>

        <ul
          ref={listRef}
          onMouseEnter={() => (pointerInList.current = true)}
          onMouseLeave={() => (pointerInList.current = false)}
          className="relative -mx-2 mt-3 max-h-[26rem] overflow-y-auto px-2">
          {heads.map((h, i) => {
            const on = highlighted.includes(i);
            const hasLinks = [h.instagram, h.linkedin].some((l) => l && l !== "#");
            return (
              <li
                key={`${h.name}-${i}`}
                ref={(el) => (rowRefs.current[i] = el)}
                onMouseEnter={() => onHoverHead(h)}
                onMouseLeave={() => onHoverHead(null)}
                className="group relative flex items-center gap-3 rounded-[6px] px-3 py-2 transition-colors duration-200"
                style={on ? { background: `${color}17` } : undefined}
              >
                {on && (
                  <motion.span
                    layoutId="head-highlight-bar"
                    className="absolute bottom-2 left-0 top-2 w-[3px] rounded-full"
                    style={{ background: color }}
                    transition={reduce ? { duration: 0 } : { duration: 0.25, ease: "easeOut" }}
                    aria-hidden="true"
                  />
                )}
                <span className="rounded-full ring-2 transition-colors" style={{ "--tw-ring-color": on ? color : "transparent" }}>
                  <Avatar />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold text-ink">{h.name}</span>
                  <span className="block truncate text-xs text-muted">{h.role} · {h.club}</span>
                </span>
                {hasLinks && (
                  <span className={`flex gap-1.5 transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100 ${on ? "opacity-100" : "opacity-0"}`}>
                    {h.instagram && h.instagram !== "#" && (
                      <a href={h.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${h.name} on Instagram`} className="rounded-[3px] border border-line bg-white p-1.5 text-ink hover:border-brand hover:text-brand">
                        <FaInstagram size={13} />
                      </a>
                    )}
                    {h.linkedin && h.linkedin !== "#" && (
                      <a href={h.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${h.name} on LinkedIn`} className="rounded-[3px] border border-line bg-white p-1.5 text-ink hover:border-brand hover:text-brand">
                        <FaLinkedin size={13} />
                      </a>
                    )}
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        <Link href="/#councils" className="btn btn-secondary mt-4 w-full text-sm">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
          {councilName} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </aside>
  );
}

// ---------------------------------------------------------------- Page
export default function ClubCategoryPage({
  category,
  title,
  intro,
  councilName,
  councilColor = "#164da0",
  clubs = [],
  clubHeads = [],
}) {
  const tab = TABS.find((t) => t.key === category) ?? { ...TABS[0], label: "Clubs" };
  const color = councilColor || tab.color;
  const [active, setActive] = useState(0);
  const [hoverClub, setHoverClub] = useState(null); // hovering the centre card
  const [hoverHead, setHoverHead] = useState(null); // hovering a head row
  const [paused, setPaused] = useState(false); // pointer or focus is on the carousel or heads
  const reduceMotion = useReducedMotion();

  // Auto-play: every few seconds the next club slides in from the right.
  // Pauses while the visitor is pointing at or tabbing through the cards or heads.
  useEffect(() => {
    if (paused || reduceMotion || clubs.length < 2) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % clubs.length), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [active, paused, reduceMotion, clubs.length]);

  // A head row being hovered moves the carousel to that head's club and outlines it.
  const onHoverHead = (h) => {
    setHoverHead(h);
    if (!h) return;
    const idx = clubs.findIndex((c) => matches(c.name, h.club));
    if (idx >= 0) setActive(idx);
  };

  const highlighted = useMemo(() => {
    const club = clubs[active];
    if (!club) return [];
    return clubHeads.map((h, i) => (matches(club.name, h.club) ? i : -1)).filter((i) => i >= 0);
  }, [active, clubs, clubHeads]);

  return (
    <div className="min-h-screen bg-white text-ink">
      <Banner tab={{ ...tab, color, council: councilName || tab.council }} title={title} intro={intro} clubs={clubs} headCount={clubHeads.length} />

      <div className="container-site py-10 md:py-12">
        <CategoryCards category={category} count={clubs.length} />

        <div
          className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
        >
          <CoverFlow
            clubs={clubs}
            active={active}
            setActive={setActive}
            outlined={Boolean(hoverHead) || hoverClub !== null}
            color={color}
            onHoverClub={setHoverClub}
          />
          <HeadsPanel
            heads={clubHeads}
            highlighted={highlighted}
            clubName={clubs[active]?.name}
            color={color}
            councilName={councilName}
            onHoverHead={onHoverHead}
          />
        </div>
      </div>
    </div>
  );
}
