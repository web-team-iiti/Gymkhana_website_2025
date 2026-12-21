"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import SectionHeading from "./ui/SectionHeading";

// Shown when the announcements table is empty or could not be read,
// and used to pad a short list (see SHOW_PLACEHOLDERS).
const ann = [
  {
    title: "Campus events",
    category: "Student notice",
    description: "Explore upcoming activities.",
    href: "/events",
  },
  {
    title: "IBCC schedule",
    category: "IBCC",
    description:
      "See the schedule and key dates for the Inter-Branch Cultural Clash.",
    href: "/ibcc/schedule",
  },
  {
    title: "Student councils",
    category: "Councils",
    description:
      "Meet the councils shaping campus life and discover their initiatives.",
    href: "/#councils",
  },
  {
    title: "Club recruitment drive",
    category: "Clubs",
    description: "Technical, cultural and sports clubs open applications for first-year members this week.",
    href: "/clubs",
  },
  {
    title: "Inter IIT Sports Meet trials",
    category: "Sports",
    description: "Trials for athletics, football and basketball squads run in the evenings at the sports complex.",
    href: "/events",
  },
  {
    title: "Hackathon registrations open",
    category: "Technical",
    description: "Form teams of up to four and register for the 24-hour campus hackathon before Friday.",
    href: "/events",
  },
  {
    title: "Open mic night",
    category: "Cultural",
    description: "Poetry, stand-up and acoustic sets. Sign up at the cultural council desk to perform.",
    href: "/events",
  },
  {
    title: "Gymkhana elections notice",
    category: "Student notice",
    description: "Nominations for the next term open soon. Read the election rules in the constitution.",
    href: "/constitution",
  },
];

// Placeholder notices fill the board while the DB has fewer than MIN_NOTES rows.
// Set SHOW_PLACEHOLDERS to false once real announcements are posted.
const SHOW_PLACEHOLDERS = true;
const MIN_NOTES = 8;

// Pin / band colour per source; anything else cycles through the council accents.
const SOURCE_COLOR = {
  "student notice": "#164da0",
  notice: "#164da0",
  ibcc: "#6b3fa0",
  councils: "#a66a00",
  sports: "#1e6fb8",
  technical: "#1f7a4d",
  cultural: "#b33a3a",
};
const CYCLE = ["#164da0", "#6b3fa0", "#a66a00", "#1e6fb8", "#1f7a4d", "#b33a3a"];
const PAPER = ["#ffffff", "#fff7d6", "#ffffff", "#eaf6ef", "#ffffff", "#f1eaf8"];
const TILT = [-2, 1.5, -1, 1, -1.5, 2];
const MAX_NOTES = 5;

const toHref = (href) => {
  if (!href) return "/";
  if (/^(https?:)?\/\//.test(href) || href.startsWith("/") || href.startsWith("#")) return href;
  return `/${href}`;
};
const colorFor = (category, i) => SOURCE_COLOR[(category || "").toLowerCase()] ?? CYCLE[i % CYCLE.length];

// Pinboard (Figma "Announcements option D"): paper notes, slightly tilted,
// with a council-coloured pin. Hover straightens and lifts a note.
const Announcements = ({ announcements }) => {
  const real = Array.isArray(announcements) ? announcements : [];
  const source =
    real.length === 0 ? ann : SHOW_PLACEHOLDERS ? [...real, ...ann.slice(0, Math.max(0, MIN_NOTES - real.length))] : real;
  const list = source.map((a, i) => ({ ...a, category: a.category || "Notice", color: colorFor(a.category, i), i }));
  const sources = ["All", ...Array.from(new Set(list.map((a) => a.category)))];
  const [filter, setFilter] = useState("All");
  const reduce = useReducedMotion();

  const filtered = filter === "All" ? list : list.filter((a) => a.category === filter);
  const shown = filtered.slice(0, MAX_NOTES);
  const hidden = filtered.length - shown.length;

  return (
    <section
      id="announcements"
      aria-labelledby="announcements-heading"
      className="scroll-mt-16 bg-[#f3f6fa] py-16 text-ink md:py-20"
      style={{
        backgroundImage: "radial-gradient(circle, rgba(22,77,160,0.12) 1px, transparent 1.5px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading id="announcements-heading" eyebrow="Notice board" title="Announcements" typewriter href="/events" linkText="All announcements" />
          {sources.length > 2 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter announcements">
              {sources.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={filter === s}
                  onClick={() => setFilter(s)}
                  className={`rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                    filter === s ? "border-navy bg-navy text-white" : "border-line bg-white text-ink hover:border-brand hover:text-brand"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map(({ title, description, href, category, color, i }, k) => (
              <motion.li
                key={`${title}-${i}`}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: -28, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: TILT[k % TILT.length] }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.95 }}
                whileHover={reduce ? undefined : { rotate: 0, y: -6 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: reduce ? 0 : k * 0.08 }}
                className="relative"
              >
                <Link
                  href={toHref(href)}
                  className="group relative flex h-full min-h-[15rem] flex-col rounded-md p-6 pt-8 shadow-[0_14px_24px_-12px_rgba(7,35,75,0.28)] transition-shadow hover:shadow-[0_24px_40px_-18px_rgba(7,35,75,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                  style={{ backgroundColor: PAPER[k % PAPER.length] }}
                >
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-2 rounded-t-md" style={{ backgroundColor: color }} />
                  <span
                    aria-hidden="true"
                    className="absolute -top-2.5 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full border-[3px] border-white shadow"
                    style={{ backgroundColor: color }}
                  />
                  <span
                    className="w-fit rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em]"
                    style={{ color, backgroundColor: `${color}1a` }}
                  >
                    {category}
                  </span>
                  <h3 className="mt-4 text-xl font-bold leading-snug text-navy">{title}</h3>
                  {description && <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{description}</p>}
                  <span className="mt-auto pt-4 text-[13px] font-semibold" style={{ color }}>
                    Read notice <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>

          {hidden > 0 && (
          <li>
            <Link
              href="/events"
              className="flex h-full min-h-[15rem] flex-col justify-center rounded-md border-2 border-dashed border-brand/40 p-8 text-brand transition-colors hover:border-brand hover:bg-white/60"
            >
              <span className="text-xl font-bold">
                + {hidden} more notice{hidden === 1 ? "" : "s"}
              </span>
              <span className="mt-2 text-sm font-semibold">
                Open the full board <span aria-hidden="true">→</span>
              </span>
            </Link>
          </li>
          )}
        </ul>
      </div>
    </section>
  );
};

export default Announcements;
