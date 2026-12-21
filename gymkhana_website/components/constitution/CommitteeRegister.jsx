"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaPlus } from "react-icons/fa";

// Figma "Statutory Oversight" option B: an accordion register. Each committee
// is one line with its lead on a pill; the open line unfolds to show its
// mandate and composition side by side. The first committee starts open.

const EASE = [0.22, 1, 0.36, 1];

const acronym = (name) => {
  const m = name.match(/\(([^)]+)\)\s*$/);
  if (m) return m[1];
  return name.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).join("");
};
const cleanName = (name) => name.replace(/\s*\([^)]+\)\s*$/, "");

export default function CommitteeRegister({ committees }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();

  return (
    <ol className="space-y-2.5">
      {committees.map((c, i) => {
        const isOpen = open === i;
        const id = `committee-${i}`;
        return (
          <motion.li
            key={c.name}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.06, ease: EASE }}
            className={`overflow-hidden rounded-xl border transition-colors duration-300 ${isOpen ? "border-brand bg-pale" : "border-line bg-white hover:border-brand/40"}`}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center gap-4 px-4 py-4 text-left sm:px-6"
              >
                <span className={`w-6 shrink-0 text-sm font-bold ${isOpen ? "text-brand" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className="hidden w-14 shrink-0 text-xs font-bold tracking-wide text-brand sm:block">{acronym(c.name)}</span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold text-ink">{cleanName(c.name)}</span>
                <span className={`hidden shrink-0 rounded-full px-3 py-1 text-xs font-medium text-ink md:block ${isOpen ? "bg-white" : "bg-pale"}`}>{c.lead}</span>
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className={`shrink-0 text-sm ${isOpen ? "text-brand" : "text-muted"}`}
                >
                  <FaPlus />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={id}
                  key="body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <div className="grid gap-5 px-4 pb-5 sm:px-6 sm:pl-[136px] md:grid-cols-2 md:gap-10">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Mandate</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink">{c.mandate}</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Composition</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink">{c.composition}</p>
                      <p className="mt-3 text-xs text-muted">
                        <span className="font-semibold text-ink md:hidden">Lead: {c.lead} · </span>
                        {c.status}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </ol>
  );
}
