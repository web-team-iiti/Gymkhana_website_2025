"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaFilter, FaCheck, FaChevronDown, FaArrowUp, FaArrowDown } from "react-icons/fa";
import { fetchFullLeaderboardData } from "../publicActions";

// Figma "IBCC standings, more animated options" pick D: live re-rank.
// When new scores arrive (the page checks every minute), rows spring to their
// new place, a contingent that climbed flashes green with an up chip, one that
// dropped gets a down chip, and a toast names the event that changed. The LIVE
// dot pulses while the page is open.

const FLASH_MS = 6000;

const EASE = [0.22, 1, 0.36, 1];


export default function LeaderboardClient({ contingents: initialContingents, events: initialEvents, scores: initialScores }) {
  const [selectedEventId, setSelectedEventId] = useState("all");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const reduce = useReducedMotion();

  const [contingents, setContingents] = useState(initialContingents);
  const [events, setEvents] = useState(initialEvents);
  const [scores, setScores] = useState(initialScores);

  // Keep up with fresh server data too (the page revalidates every minute).
  useEffect(() => setContingents(initialContingents), [initialContingents]);
  useEffect(() => setEvents(initialEvents), [initialEvents]);
  useEffect(() => setScores(initialScores), [initialScores]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsDropdownOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const data = await fetchFullLeaderboardData();
        if (data.contingents && data.contingents.length > 0) {
          setContingents(data.contingents);
          setEvents(data.events);
          setScores(data.scores);
        }
      } catch {
        console.error("Failed to poll leaderboard data");
      }
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const leaderboard = useMemo(() => {
    const rows = contingents.map((c) => {
      let totalScore = 0;
      for (const s of scores) {
        if (s.contingent_id !== c.id) continue;
        if (selectedEventId === "all" || selectedEventId === s.event_id.toString()) totalScore += s.score;
      }
      return { ...c, totalScore };
    });
    return rows.sort((a, b) => b.totalScore - a.totalScore);
  }, [contingents, scores, selectedEventId]);

  // Rank changes and the latest score, worked out between polls.
  const prevRanks = useRef(null);
  const prevScores = useRef(null);
  const prevFilter = useRef(selectedEventId);
  const [moves, setMoves] = useState({});
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const ranks = Object.fromEntries(leaderboard.map((r, i) => [r.id, i]));
    const filterChanged = prevFilter.current !== selectedEventId;
    if (prevRanks.current && !filterChanged) {
      const m = {};
      for (const [id, i] of Object.entries(ranks)) {
        const before = prevRanks.current[id];
        if (before !== undefined && before !== i) m[id] = before - i; // positive = climbed
      }
      if (Object.keys(m).length) {
        setMoves(m);
        const t = setTimeout(() => setMoves({}), FLASH_MS);
        prevRanks.current = ranks;
        prevFilter.current = selectedEventId;
        return () => clearTimeout(t);
      }
    }
    prevRanks.current = ranks;
    prevFilter.current = selectedEventId;
  }, [leaderboard, selectedEventId]);

  useEffect(() => {
    const now = Object.fromEntries(scores.map((x) => [`${x.event_id}-${x.contingent_id}`, x]));
    if (prevScores.current) {
      let best = null;
      for (const [k, x] of Object.entries(now)) {
        const diff = x.score - (prevScores.current[k]?.score || 0);
        if (diff > 0 && (!best || diff > best.diff)) best = { ...x, diff };
      }
      if (best) {
        const who = contingents.find((c) => c.id === best.contingent_id)?.name || "A contingent";
        const ev = events.find((e) => e.id === best.event_id)?.name;
        setToast(`${who} +${best.diff}${ev ? ` in ${ev}` : ""}`);
        const t = setTimeout(() => setToast(null), FLASH_MS);
        prevScores.current = now;
        return () => clearTimeout(t);
      }
    }
    prevScores.current = now;
  }, [scores, contingents, events]);

  const top = leaderboard[0]?.totalScore || 0;
  const eventName = selectedEventId === "all" ? "Overall (all events)" : events.find((e) => e.id.toString() === selectedEventId)?.name;

  return (
    <div className="mx-auto max-w-5xl">
      {/* Filter bar */}
      <div className="mb-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-line bg-white p-4 shadow-sm sm:flex-row sm:items-center md:p-5">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">Live standings</h2>
            <p className="text-sm text-muted">{eventName} · updates every minute</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-cult/10 px-3 py-1 text-xs font-bold text-cult">
            <span className="relative flex h-2.5 w-2.5">
              {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cult opacity-60" />}
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cult" />
            </span>
            LIVE
          </span>
        </div>
        <div className="relative w-full sm:w-auto" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsDropdownOpen((o) => !o)}
            aria-expanded={isDropdownOpen}
            className="flex h-11 w-full items-center justify-between gap-2 rounded-lg border border-line bg-white px-4 text-sm font-medium text-ink transition hover:border-brand sm:w-64"
          >
            <span className="flex items-center gap-2 truncate"><FaFilter size={12} className="shrink-0 text-brand" /><span className="truncate">{selectedEventId === "all" ? "Filter by event" : eventName}</span></span>
            <FaChevronDown size={12} className={`shrink-0 transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`} />
          </button>
          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="absolute right-0 top-full z-50 mt-2 max-h-80 w-full origin-top overflow-y-auto rounded-xl border border-line bg-white p-1.5 shadow-xl sm:w-72"
              >
                {[{ id: "all", name: "Overall (all events)" }, ...events].map((ev) => {
                  const id = ev.id.toString();
                  const active = selectedEventId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => { setSelectedEventId(id); setIsDropdownOpen(false); }}
                      className={`flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm transition ${active ? "bg-pale font-semibold text-brand" : "text-ink hover:bg-pale/60"}`}
                    >
                      <span className="truncate pr-2">{ev.name}</span>
                      {active && <FaCheck size={11} className="shrink-0" />}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {leaderboard.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line p-12 text-center text-muted">No contingents have been added yet.</p>
      ) : (
        <LayoutGroup>
          <div className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
            <div className="grid grid-cols-[56px_minmax(0,1fr)_96px] border-b border-line bg-pale px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted md:grid-cols-[72px_minmax(0,1.2fr)_minmax(0,2fr)_72px_100px] md:px-6">
              <span>Rank</span><span>Contingent</span><span className="hidden md:block">Share of leader</span><span className="hidden md:block" /><span className="text-right">Score</span>
            </div>
            <ul>
              {leaderboard.map((row, idx) => {
                const mv = moves[row.id];
                const up = mv > 0;
                return (
                  <motion.li
                    key={row.id}
                    layout={!reduce}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="relative grid grid-cols-[56px_minmax(0,1fr)_96px] items-center border-b border-line/70 px-4 py-4 last:border-b-0 md:grid-cols-[72px_minmax(0,1.2fr)_minmax(0,2fr)_72px_100px] md:px-6"
                  >
                    <AnimatePresence>
                      {mv && up && (
                        <motion.span
                          aria-hidden="true"
                          className="absolute inset-0 bg-[#e7f4ec]"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: [0, 1, 0.6] }}
                          exit={{ opacity: 0, transition: { duration: 0.8 } }}
                          transition={{ duration: 0.9 }}
                        />
                      )}
                    </AnimatePresence>
                    <span className={`relative text-lg font-bold tabular-nums ${idx < 3 ? "text-brand" : "text-muted"}`}>#{idx + 1}</span>
                    <span className="relative truncate pr-3 font-semibold text-ink">{row.name}</span>
                    <span className="relative hidden pr-6 md:block">
                      <span className="block h-2 overflow-hidden rounded-full bg-pale">
                        <motion.span
                          className="block h-full rounded-full bg-brand"
                          initial={reduce ? false : { width: 0 }}
                          animate={{ width: top > 0 ? `${(row.totalScore / top) * 100}%` : "0%" }}
                          transition={{ duration: 0.9, delay: 0.05 + idx * 0.04, ease: EASE }}
                        />
                      </span>
                    </span>
                    <span className="relative hidden md:block">
                      <AnimatePresence>
                        {mv && (
                          <motion.span
                            initial={{ opacity: 0, scale: 0.6, y: up ? 6 : -6 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${up ? "bg-snt/10 text-snt" : "bg-cult/10 text-cult"}`}
                          >
                            {up ? <FaArrowUp size={9} /> : <FaArrowDown size={9} />} {Math.abs(mv)}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                    <span className="relative text-right text-lg font-bold tabular-nums text-ink">{row.totalScore}</span>
                  </motion.li>
                );
              })}
            </ul>
          </div>
          <AnimatePresence>
            {toast && (
              <motion.p
                role="status"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-snt/10 px-4 py-2 text-sm font-semibold text-snt"
              >
                <FaArrowUp size={11} /> {toast} · just now
              </motion.p>
            )}
          </AnimatePresence>
        </LayoutGroup>
      )}
    </div>
  );
}
