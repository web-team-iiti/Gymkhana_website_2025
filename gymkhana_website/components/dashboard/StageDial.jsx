"use client";
import { motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";

// Figma "Proposal tracker" option E: a stage dial whose needle swings to the
// proposal's current stage, with split bars below it. When the proposal has a
// budget, the first bar splits the total between its line items; the second
// always splits the file's time between the desks that held it (worked out
// from the approval log).

const STAGES = [
  { key: "OFFICE_REVIEW", label: "Office" },
  { key: "ADOSA_REVIEW", label: "ADOSA" },
  { key: "DOSA_REVIEW", label: "Dean" },
  { key: "APPROVED", label: "Approved" },
];
const DESK_TONE = { office: "#164da0", adosa: "#6b3fa0", dosa: "#1f7a4d", gs_snt: "#a66a00", general_secretary: "#a66a00", club_head: "#1e6fb8" };
const EASE = [0.22, 1, 0.36, 1];
const ITEM_TONES = ["#164da0", "#1f7a4d", "#a66a00", "#6b3fa0", "#b33a3a", "#1e6fb8", "#0f3b7d", "#476381"];
const inr = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(n) || 0);

const STATE = {
  REJECTED: { text: "Rejected", tone: "#b33a3a" },
  NEEDS_CORRECTION: { text: "Sent back for correction", tone: "#c2410c" },
  APPROVED: { text: "Approved", tone: "#1f7a4d" },
};

function splitByDesk(createdAt, logs) {
  const events = [...logs].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  const out = {};
  let from = new Date(createdAt).getTime();
  for (const e of events) {
    const to = new Date(e.timestamp).getTime();
    const desk = (e.actor_role || "other").toLowerCase();
    out[desk] = (out[desk] || 0) + Math.max(0, to - from);
    from = to;
  }
  const total = Object.values(out).reduce((a, b) => a + b, 0);
  return { parts: Object.entries(out).filter(([, v]) => v > 0).map(([desk, ms]) => ({ desk, ms, share: total ? ms / total : 0 })), total };
}

const days = (ms) => {
  const d = ms / 86400000;
  return d < 1 ? `${Math.max(1, Math.round(ms / 3600000))}h` : `${d.toFixed(d < 10 ? 1 : 0)}d`;
};

export default function StageDial({ stage, createdAt, logs = [], budget = null }) {
  const reduce = useReducedMotion();
  let idx = STAGES.findIndex((s) => s.key === stage);
  const special = STATE[stage];
  if (idx === -1) {
    // Rejected or sent back: point at the last desk that acted.
    const last = [...logs].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0];
    const r = (last?.actor_role || "").toLowerCase();
    idx = r === "dosa" ? 2 : r === "adosa" ? 1 : 0;
  }
  const angle = -90 + (180 * (idx + 0.5)) / STAGES.length;
  const { parts, total } = splitByDesk(createdAt, logs);
  const items = Array.isArray(budget?.items) ? budget.items.filter((it) => Number(it.amount) > 0) : [];
  const budgetTotal = Number(budget?.total) || items.reduce((sum, it) => sum + Number(it.amount), 0);

  const W = 260, H = 150, cx = W / 2, cy = 135, R = 110;
  const arc = (i) => {
    const a0 = Math.PI - (Math.PI * i) / STAGES.length;
    const a1 = Math.PI - (Math.PI * (i + 1)) / STAGES.length;
    const p = (a) => [cx + R * Math.cos(a), cy - R * Math.sin(a)];
    const [x0, y0] = p(a0 - 0.03);
    const [x1, y1] = p(a1 + 0.03);
    return `M ${x0} ${y0} A ${R} ${R} 0 0 1 ${x1} ${y1}`;
  };

  return (
    <div className="rounded-xl border border-line bg-[#fff] p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-ink">Where this file is</h3>
        <span className="rounded-full px-2.5 py-1 text-xs font-semibold" style={{ color: special?.tone || "#164da0", background: `${special?.tone || "#164da0"}14` }}>
          {special?.text || `With ${STAGES[idx].label}`}
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H + 10}`} className="mx-auto mt-3 w-full max-w-[280px]">
        {STAGES.map((s, i) => (
          <motion.path
            key={s.key}
            d={arc(i)}
            fill="none"
            strokeWidth="16"
            strokeLinecap="round"
            stroke={i < idx || stage === "APPROVED" ? "#164da0" : i === idx ? (special?.tone || "#164da0") : "#d4e3f4"}
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: i * 0.12, ease: EASE }}
          />
        ))}
        {STAGES.map((s, i) => {
          const a = Math.PI - (Math.PI * (i + 0.5)) / STAGES.length;
          return (
            <text key={s.key} x={cx + (R - 30) * Math.cos(a)} y={cy - (R - 30) * Math.sin(a) + 4} textAnchor="middle" className="fill-[#476381] text-[10px] font-semibold">
              {s.label}
            </text>
          );
        })}
        <motion.g
          style={{ originX: `${cx}px`, originY: `${cy}px` }}
          initial={reduce ? false : { rotate: -90 }}
          animate={{ rotate: angle }}
          transition={{ type: "spring", stiffness: 70, damping: 11, delay: 0.5 }}
        >
          <line x1={cx} y1={cy} x2={cx} y2={cy - R + 34} stroke="#07234b" strokeWidth="4" strokeLinecap="round" />
        </motion.g>
        <circle cx={cx} cy={cy} r="9" fill="#07234b" />
        <circle cx={cx} cy={cy} r="3.5" fill="#fff" />
      </svg>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs text-muted">
          <span>Budget</span>
          {items.length > 0 && <span className="text-sm font-bold text-ink">{inr(budgetTotal)}</span>}
        </div>
        {items.length === 0 ? (
          <p className="mt-2 text-xs text-muted">No budget requested.</p>
        ) : (
          <>
            <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-pale">
              {items.map((it, i) => (
                <motion.span
                  key={`${it.label}-${i}`}
                  className="h-full"
                  style={{ background: ITEM_TONES[i % ITEM_TONES.length] }}
                  initial={reduce ? false : { width: 0 }}
                  animate={{ width: `${budgetTotal ? (Number(it.amount) / budgetTotal) * 100 : 0}%` }}
                  transition={{ duration: 0.7, delay: 0.6 + i * 0.08, ease: EASE }}
                />
              ))}
            </div>
            <ul className="mt-3 space-y-1.5 text-xs">
              {items.map((it, i) => (
                <li key={`${it.label}-${i}`} className="flex items-center gap-2 text-ink">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: ITEM_TONES[i % ITEM_TONES.length] }} />
                  <span className="min-w-0 flex-1 truncate">{it.label}</span>
                  <span className="tabular-nums text-muted">{inr(it.amount)}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <div className="mt-5 border-t border-line pt-4">
        <div className="flex items-center justify-between text-xs text-muted">
          <span>Time with each desk</span>
          {total > 0 && <span>{days(total)} in all</span>}
        </div>
        {parts.length === 0 ? (
          <p className="mt-2 text-xs text-muted">No desk has acted on it yet.</p>
        ) : (
          <>
            <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-pale">
              {parts.map((p, i) => (
                <motion.span
                  key={p.desk}
                  className="h-full"
                  style={{ background: DESK_TONE[p.desk] || "#476381" }}
                  initial={reduce ? false : { width: 0 }}
                  animate={{ width: `${p.share * 100}%` }}
                  transition={{ duration: 0.7, delay: 0.7 + i * 0.1, ease: EASE }}
                />
              ))}
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
              {parts.map((p) => (
                <li key={p.desk} className="flex items-center gap-1.5 text-ink">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: DESK_TONE[p.desk] || "#476381" }} />
                  <span className="capitalize">{p.desk.replace(/_/g, " ")}</span>
                  <span className="text-muted">{days(p.ms)}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
