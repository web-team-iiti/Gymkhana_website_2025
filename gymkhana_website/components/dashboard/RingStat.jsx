"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";

// Figma "Overview stats" option C: each number sits in a progress ring that
// fills to its share of the group total, and the number counts up.
const TONES = {
  "text-yellow-500": "#a66a00",
  "text-green-500": "#1f7a4d",
  "text-red-500": "#b33a3a",
  "text-blue-500": "#164da0",
  "text-blue-400": "#164da0",
  "text-purple-500": "#6b3fa0",
  "text-orange-500": "#c2410c",
};

export default function RingStat({ icon, color, title, value, label, total, isUrgent }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const v = Number(value) || 0;
  const t = Math.max(Number(total) || 0, v);
  const share = t > 0 ? v / t : 0;
  const tone = TONES[color] || "#164da0";
  const [shown, setShown] = useState(reduce ? v : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) { setShown(v); return; }
    const c = animate(0, v, { duration: 1.1, ease: [0.22, 1, 0.36, 1], onUpdate: (n) => setShown(Math.round(n)) });
    return () => c.stop();
  }, [inView, v, reduce]);

  const size = 92;
  const stroke = 9;
  const r = (size - stroke) / 2;
  const C = 2 * Math.PI * r;

  return (
    <div ref={ref} className={`flex h-full items-center gap-4 rounded-xl border bg-[#fff] p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md md:gap-5 md:p-5 ${isUrgent && v > 0 ? "border-[#b33a3a]/40" : "border-line"}`}>
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#eef5fd" strokeWidth={stroke} />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={tone}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={C}
            initial={{ strokeDashoffset: C }}
            animate={{ strokeDashoffset: inView ? C * (1 - share) : C }}
            transition={{ duration: reduce ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center text-2xl font-bold tabular-nums text-ink">{shown}</span>
      </div>
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-sm font-semibold text-ink">
          <span style={{ color: tone }}>{icon}</span>
          <span className="truncate">{title}</span>
        </p>
        <p className="mt-1 text-xs text-muted">
          {label}
          {t > 0 && <span> · {Math.round(share * 100)}% of {t}</span>}
        </p>
      </div>
    </div>
  );
}
