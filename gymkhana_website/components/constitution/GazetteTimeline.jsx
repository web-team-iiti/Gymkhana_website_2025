"use client";
import { motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaFileAlt } from "react-icons/fa";

// Figma "Legislative Gazette" option B: a year timeline, newest first.
// The spine draws down as the section scrolls into view, and each record
// slides in beside its dot. Dot and pill colours follow the record's category.

const CATEGORY_STYLE = {
  "Senate MoMs": { dot: "bg-brand", pill: "bg-pale text-brand" },
  "Constitutional Amendments": { dot: "bg-alumni", pill: "bg-[#f1ebf8] text-alumni" },
  "Financial Reports": { dot: "bg-snt", pill: "bg-[#e8f4ee] text-snt" },
  "Election Code": { dot: "bg-cult", pill: "bg-[#f8eaea] text-cult" },
  "Regulations & Codes": { dot: "bg-acad", pill: "bg-[#fbf1df] text-acad" },
};
const fallback = { dot: "bg-muted", pill: "bg-pale text-muted" };

const EASE = [0.22, 1, 0.36, 1];

function shortDate(d) {
  const t = new Date(d);
  if (Number.isNaN(t.getTime())) return d;
  return t.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

export default function GazetteTimeline({ documents, onOpen, onCite }) {
  const reduce = useReducedMotion();
  const sorted = [...documents].sort((a, b) => new Date(b.date) - new Date(a.date));
  const groups = [];
  for (const doc of sorted) {
    const year = new Date(doc.date).getFullYear() || doc.academicYear;
    const last = groups[groups.length - 1];
    if (last && last.year === year) last.docs.push(doc);
    else groups.push({ year, docs: [doc] });
  }

  let order = 0;
  return (
    <div className="relative">
      {/* spine */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-2 left-[7px] top-2 w-0.5 origin-top rounded-full bg-brand sm:left-[119px]"
        initial={reduce ? false : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.1, ease: EASE }}
      />
      <div className="space-y-6">
        {groups.map((g) => (
          <div key={g.year} className="relative sm:grid sm:grid-cols-[100px_minmax(0,1fr)] sm:gap-10">
            <p className="mb-3 pl-8 text-2xl font-bold text-ink sm:mb-0 sm:pl-0 sm:pt-3 sm:text-right">{g.year}</p>
            <ol className="space-y-3">
              {g.docs.map((doc) => {
                const st = CATEGORY_STYLE[doc.category] || fallback;
                const delay = 0.15 + 0.08 * order++;
                return (
                  <motion.li
                    key={doc.id}
                    className="relative pl-8 sm:pl-0"
                    initial={reduce ? false : { opacity: 0, x: 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay, ease: EASE }}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-[2px] top-7 h-3 w-3 rounded-full ring-4 ring-white sm:-left-[27px] ${st.dot}`}
                    />
                    <div className="group flex flex-col gap-3 rounded-xl border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-md sm:flex-row sm:items-center sm:gap-6 sm:px-5">
                      <button type="button" onClick={() => onOpen(doc)} className="min-w-0 flex-1 text-left">
                        <span className="block text-xs font-semibold text-brand">{shortDate(doc.date)}</span>
                        <span className="mt-0.5 block truncate text-base font-semibold text-ink group-hover:text-brand">
                          {doc.title.replace(/\s+—\s+Minutes of Meeting \(MoM\)$/, "")}
                        </span>
                      </button>
                      <span className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${st.pill}`}>{doc.category}</span>
                      <span className="hidden w-44 shrink-0 font-mono text-xs text-muted lg:block">{doc.refNumber}</span>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpen(doc)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-brand"
                        >
                          <FaFileAlt className="text-[11px]" /> View
                        </button>
                        <button
                          type="button"
                          onClick={() => onCite(doc)}
                          className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink transition hover:border-brand hover:text-brand"
                        >
                          Cite
                        </button>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
