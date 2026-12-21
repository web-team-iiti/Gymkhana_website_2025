"use client";
import { motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";

// Figma "Democratic Framework" option C: a classical portico. The Constitution
// is the base, the four tiers are the pillars, and the Students' Gymkhana is
// the roof they hold up. On scroll the base settles, the pillars rise one by
// one, then the roof comes down onto them.

const EASE = [0.22, 1, 0.36, 1];

const TIERS = [
  { tag: "Statutory oversight", tone: "text-acad", title: "Directorate & Deans", desc: "Ensures adherence to the Institute Acts and educational charters.", lead: "Director & Dean of Student Affairs" },
  { tag: "Legislative", tone: "text-brand", title: "The Student Senate", desc: "The apex legislative, policy-making and budgetary body representing all students.", lead: "Speaker & Elected Senators" },
  { tag: "Executive", tone: "text-snt", title: "The Executive Council", desc: "Runs day to day: policies, campus festivals, clubs and council work.", lead: "President & 8 General Secretaries" },
  { tag: "Independent", tone: "text-alumni", title: "Regulatory Cells", desc: "Protect electoral integrity, rules review and grievance redressal.", lead: "Central Election Commission & CRRC" },
];

function Fluting() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-5 inset-y-3 hidden justify-between md:flex">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="w-1.5 rounded-full bg-[#efe3c8]" />
      ))}
    </div>
  );
}

export default function GovernancePortico() {
  const reduce = useReducedMotion();
  const anim = (from, delay, extra = {}) =>
    reduce
      ? {}
      : {
          initial: from,
          whileInView: { opacity: 1, y: 0, scaleY: 1, scaleX: 1 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.6, delay, ease: EASE, ...extra },
        };

  return (
    <div className="mx-auto max-w-5xl">
      {/* roof */}
      <motion.div {...anim({ opacity: 0, y: -40 }, 0.75)}>
        <div
          className="mx-auto flex h-16 w-[86%] items-end justify-center bg-navy pb-2 sm:h-24"
          style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white sm:text-xs">Students&rsquo; Gymkhana</span>
        </div>
        <div className="mx-[3%] mt-1.5 h-4 rounded-sm bg-navy sm:h-5" />
      </motion.div>

      {/* pillars */}
      <div className="mx-[6%] grid grid-cols-1 gap-4 py-3 sm:grid-cols-2 md:grid-cols-4 md:gap-8">
        {TIERS.map((t, i) => (
          <motion.div
            key={t.title}
            className="relative origin-bottom rounded-md border border-[#efe3c8] bg-[#fdfaf2] md:min-h-[320px]"
            {...anim({ opacity: 0, scaleY: 0.2 }, 0.15 + i * 0.12)}
          >
            <Fluting />
            <div className="relative flex h-full items-center p-3 md:px-2">
              <div className="w-full rounded-lg border border-[#efe3c8] bg-white p-4 shadow-sm">
                <p className={`text-[10px] font-semibold uppercase tracking-wider ${t.tone}`}>{t.tag}</p>
                <h3 className="mt-1 text-base font-bold leading-snug text-ink">{t.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{t.desc}</p>
                <p className="mt-3 border-t border-line pt-2 text-[11px] font-medium text-ink">{t.lead}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* base */}
      <motion.div {...anim({ opacity: 0, y: 24 }, 0)}>
        <div className="mx-[1%] flex h-10 items-center justify-center rounded-sm bg-navy">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white sm:text-xs">The Constitution</span>
        </div>
        <div className="mt-1 h-2 rounded-sm bg-brand" />
      </motion.div>
    </div>
  );
}
