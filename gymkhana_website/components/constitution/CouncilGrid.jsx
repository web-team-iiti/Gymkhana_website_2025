"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { IoMailOutline } from "react-icons/io5";
import { MdVerified } from "react-icons/md";

// Figma "Executive Council" option B: the President leads with a tall navy
// card, and the eight General Secretaries sit in an even grid beside it, each
// with a strip in their council's colour.

const EASE = [0.22, 1, 0.36, 1];

const COUNCIL_TONE = [
  [/science|tech/i, { bar: "bg-snt", soft: "bg-[#e8f4ee] text-snt" }],
  [/cultur/i, { bar: "bg-cult", soft: "bg-[#f8eaea] text-cult" }],
  [/hostel/i, { bar: "bg-brand", soft: "bg-pale text-brand" }],
  [/academic/i, { bar: "bg-acad", soft: "bg-[#fbf1df] text-acad" }],
  [/sport/i, { bar: "bg-sports", soft: "bg-[#e6f0fa] text-sports" }],
  [/alumni|outreach|counsel/i, { bar: "bg-alumni", soft: "bg-[#f1ebf8] text-alumni" }],
  [/mess|cafeteria/i, { bar: "bg-navy", soft: "bg-pale text-navy" }],
];
const toneFor = (council) => (COUNCIL_TONE.find(([re]) => re.test(council)) || [null, { bar: "bg-brand", soft: "bg-pale text-brand" }])[1];
const initials = (name) => name.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

function Avatar({ person, className, textClass }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative flex items-center justify-center overflow-hidden rounded-full ${className}`}>
      <span className={`font-bold ${textClass}`}>{initials(person.name)}</span>
      {!failed && person.img && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={person.img} alt={person.name} onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
      )}
    </div>
  );
}

export default function CouncilGrid({ bearers }) {
  const reduce = useReducedMotion();
  const president = bearers.find((b) => /president/i.test(b.title)) || bearers[0];
  const rest = bearers.filter((b) => b !== president);
  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.5, delay, ease: EASE },
        };

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)]">
      <motion.article {...rise(0)} className="flex flex-col rounded-2xl bg-navy p-7 text-white shadow-xl sm:p-8">
        <Avatar person={president} className="h-28 w-28 bg-white/10 ring-4 ring-white/10" textClass="text-3xl text-sky-200" />
        <p className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">{president.title}</p>
        <h3 className="mt-1 text-3xl font-bold">{president.name}</h3>
        <p className="mt-1 text-sm text-white/70">{president.council}</p>
        <p className="mt-6 text-sm leading-relaxed text-white/85">{president.roleDescription}</p>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-amber-300">
            <MdVerified /> {president.status || "Verified in office"} · {president.tenure}
          </span>
          {president.email && (
            <a href={`mailto:${president.email}`} className="inline-flex items-center gap-1.5 text-xs text-white/70 transition hover:text-white">
              <IoMailOutline /> {president.email}
            </a>
          )}
        </div>
      </motion.article>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {rest.map((b, i) => {
          const tone = toneFor(b.council);
          return (
            <motion.article
              key={b.name}
              {...rise(0.08 + i * 0.06)}
              className="group relative flex flex-col items-center overflow-hidden rounded-xl border border-line bg-white px-4 pb-4 pt-6 text-center transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${tone.bar}`} />
              <Avatar person={b} className={`h-20 w-20 ${tone.soft}`} textClass="text-2xl" />
              <h3 className="mt-4 text-sm font-bold text-ink">{b.name}</h3>
              <p className="mt-1 text-xs leading-snug text-muted">{b.council}</p>
              <div className="mt-auto flex flex-col items-center gap-1 pt-4">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-snt">
                  <MdVerified /> Verified
                </span>
                {b.email && (
                  <a href={`mailto:${b.email}`} className="inline-flex items-center gap-1 text-[11px] text-muted transition hover:text-brand">
                    <IoMailOutline /> {b.email}
                  </a>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
