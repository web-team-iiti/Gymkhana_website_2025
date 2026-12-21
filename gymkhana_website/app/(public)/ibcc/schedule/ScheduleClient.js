"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaMapMarkerAlt, FaSearch, FaCalendarAlt } from "react-icons/fa";

// Figma "IBCC schedule" option A: day tabs over a vertical timeline. The live
// event gets a pulsing marker, and the list cross-fades between days.

const TZ = "Asia/Kolkata";
const STATUSES = ["All", "Live Now", "Upcoming", "Completed"];
const EASE = [0.22, 1, 0.36, 1];

const dayKey = (iso) => new Date(iso).toLocaleDateString("en-CA", { timeZone: TZ });
const dayLabel = (iso) => new Date(iso).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: TZ });
const time = (iso) => new Date(iso).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", timeZone: TZ });

export default function ScheduleClient({ events }) {
  const [now, setNow] = useState(() => new Date());
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const reduce = useReducedMotion();

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const status = (e) => {
    const s = new Date(e.start_time);
    const en = new Date(e.end_time);
    if (now < s) return "Upcoming";
    if (now <= en) return "Live Now";
    return "Completed";
  };

  const days = useMemo(() => {
    const map = new Map();
    for (const e of events) {
      const k = dayKey(e.start_time);
      if (!map.has(k)) map.set(k, { key: k, label: dayLabel(e.start_time), events: [] });
      map.get(k).events.push(e);
    }
    return [...map.values()];
  }, [events]);

  const today = dayKey(new Date().toISOString());
  const [day, setDay] = useState(() => (days.find((d) => d.key >= today) || days[0])?.key);

  const q = searchQuery.trim().toLowerCase();
  const searching = q.length > 0;
  const visible = events.filter((e) => {
    if (!searching && dayKey(e.start_time) !== day) return false;
    const st = status(e);
    const text = e.name.toLowerCase().includes(q) || (e.venue && e.venue.toLowerCase().includes(q));
    return text && (statusFilter === "All" || st === statusFilter);
  });

  return (
    <div className="mx-auto max-w-4xl">
      {/* Day tabs */}
      {days.length > 0 && (
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="tablist" aria-label="Days">
          {days.map((d, i) => {
            const active = !searching && d.key === day;
            return (
              <button
                key={d.key}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => { setDay(d.key); setSearchQuery(""); }}
                className={`relative shrink-0 rounded-lg px-4 py-2.5 text-left transition ${active ? "text-[#fff]" : "text-ink hover:bg-pale"}`}
              >
                {active && <motion.span layoutId="day-tab" className="absolute inset-0 rounded-lg bg-navy" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                <span className={`relative block text-[11px] font-semibold uppercase tracking-wide ${active ? "text-[#fff]/70" : "text-muted"}`}>Day {i + 1}</span>
                <span className="relative block text-sm font-semibold">{d.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Search and status */}
      <div className="mb-8 flex flex-col gap-3 md:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search events or venues</span>
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={13} />
          <input
            type="text"
            placeholder="Search all days by event or venue"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-11 w-full rounded-lg border border-line bg-white pl-10 pr-4 text-sm text-ink outline-none transition placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </label>
        <div className="flex gap-1 rounded-lg border border-line bg-white p-1">
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition ${statusFilter === s ? "text-brand" : "text-muted hover:text-ink"}`}
            >
              {statusFilter === s && <motion.span layoutId="status-pill" className="absolute inset-0 rounded-md bg-pale" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              <span className="relative">{s}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <AnimatePresence mode="wait">
        <motion.div
          key={(searching ? "search" : day) + statusFilter}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          {visible.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line p-12 text-center">
              <FaCalendarAlt size={28} className="mx-auto mb-3 text-brand/40" />
              <p className="font-semibold text-ink">No events found</p>
              <p className="mt-1 text-sm text-muted">Nothing matches this day, search or status.</p>
              {(searching || statusFilter !== "All") && (
                <button type="button" onClick={() => { setSearchQuery(""); setStatusFilter("All"); }} className="btn btn-secondary mt-4">Clear filters</button>
              )}
            </div>
          ) : (
            <ol className="relative ml-3 border-l-2 border-line">
              {visible.map((e, i) => {
                const st = status(e);
                const live = st === "Live Now";
                const done = st === "Completed";
                return (
                  <motion.li
                    key={e.id}
                    initial={reduce ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.05, ease: EASE }}
                    className="relative pb-6 pl-8 last:pb-0"
                  >
                    <span className="absolute -left-[9px] top-5 grid h-4 w-4 place-items-center">
                      {live && !reduce && <span className="absolute h-4 w-4 animate-ping rounded-full bg-cult/50" />}
                      <span className={`relative h-3.5 w-3.5 rounded-full border-2 border-white ${live ? "bg-cult" : done ? "bg-placeholder" : "bg-brand"}`} />
                    </span>
                    <div className={`rounded-xl border bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md ${live ? "border-cult/40" : "border-line"} ${done ? "opacity-70" : ""}`}>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold tabular-nums text-brand">{time(e.start_time)} to {time(e.end_time)}{searching && <span className="font-normal text-muted"> · {dayLabel(e.start_time)}</span>}</p>
                          <h3 className="mt-1 text-lg font-semibold text-ink">{e.name}</h3>
                          {e.venue && <p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><FaMapMarkerAlt size={12} /> {e.venue}</p>}
                        </div>
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${live ? "bg-cult/10 text-cult" : done ? "bg-pale text-muted" : "bg-brand/10 text-brand"}`}>
                          {live ? "Live now" : st}
                        </span>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
