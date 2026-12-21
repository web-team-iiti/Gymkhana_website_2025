"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaSearch } from "react-icons/fa";
import { councilFor, formatDate, statusFor } from "./eventMeta";

// Events search, Figma "Search & filters · option C (command search with suggestions)".
// Press / or Ctrl K to focus. Typing filters the list below (same ?query= URL
// param as before) and opens grouped suggestions: Events and Councils.
// Arrow keys move the highlight, Enter opens it, Esc closes the panel.

const MAX_EVENTS = 5;
const MAX_COUNCILS = 3;

export default function EventCommandSearch({ events = [], councils = [] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const reduce = useReducedMotion();
  const listId = useId();
  const inputRef = useRef(null);
  const wrapRef = useRef(null);

  const [term, setTerm] = useState(searchParams.get("query")?.toString() || "");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  // Keep the URL in sync (debounced), so the server-filtered list updates.
  useEffect(() => {
    const t = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (term) params.set("query", term);
      else params.delete("query");
      const next = params.toString();
      if (next !== searchParams.toString()) router.replace(`${pathname}${next ? `?${next}` : ""}`, { scroll: false });
    }, 300);
    return () => clearTimeout(t);
  }, [term, pathname, router, searchParams]);

  // "/" or Ctrl/Cmd K focuses the search from anywhere on the page.
  useEffect(() => {
    const onKey = (e) => {
      const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close when clicking outside.
  useEffect(() => {
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const groups = useMemo(() => {
    const q = term.trim().toLowerCase();
    if (!q) return [];
    const ev = events
      .filter((e) => `${e.title} ${e.subtitle ?? ""}`.toLowerCase().includes(q))
      .slice(0, MAX_EVENTS)
      .map((e) => {
        const status = statusFor(e.event_date);
        return {
          key: `e-${e.id}`,
          href: `/events/${e.id}`,
          title: e.title,
          meta: `${formatDate(e.event_date)}${e.subtitle ? ` · ${e.subtitle}` : ""}${status === "past" ? " · Past" : status === "live" ? " · Live now" : ""}`,
          color: councilFor(e.subtitle).color,
        };
      });
    const co = councils
      .filter((c) => c.name.toLowerCase().includes(q))
      .slice(0, MAX_COUNCILS)
      .map((c) => ({ key: `c-${c.id}`, href: `/councils/${c.id}`, title: c.name, meta: "Council page", logo: c.logo, color: c.color }));
    return [
      { label: "Events", items: ev },
      { label: "Councils", items: co },
    ].filter((g) => g.items.length > 0);
  }, [term, events, councils]);

  const flat = groups.flatMap((g) => g.items);
  const showPanel = open && term.trim().length > 0;

  useEffect(() => setActive(0), [term]);

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (!flat.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => (a + 1) % flat.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + flat.length) % flat.length);
    } else if (e.key === "Enter" && showPanel) {
      e.preventDefault();
      router.push(flat[active].href);
    }
  };

  let idx = -1;

  return (
    <div ref={wrapRef} className="relative mx-auto w-full max-w-3xl">
      <div className="relative">
        <FaSearch aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showPanel && flat[active] ? `${listId}-${flat[active].key}` : undefined}
          aria-label="Search events and councils"
          placeholder="Search events, councils or venues…"
          value={term}
          onChange={(e) => {
            setTerm(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className="h-14 w-full rounded-[8px] border border-line bg-white pl-12 pr-24 text-[17px] text-ink shadow-[0_10px_30px_-18px_rgba(7,35,75,0.45)] transition-colors placeholder:text-muted focus:border-brand focus:outline-none md:h-16 md:text-[19px]"
        />
        <kbd className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-[4px] border border-line bg-pale px-2 py-1 font-sans text-xs font-semibold text-muted sm:block">
          Ctrl K
        </kbd>
      </div>

      <AnimatePresence>
        {showPanel && (
          <motion.div
            id={listId}
            role="listbox"
            aria-label="Suggestions"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-[8px] border border-line bg-white p-2 text-left shadow-[0_18px_40px_-16px_rgba(7,35,75,0.35)]"
          >
            {groups.length === 0 ? (
              <p className="px-3 py-4 text-sm text-muted">No events or councils match “{term}”.</p>
            ) : (
              groups.map((g, gi) => (
                <div key={g.label} className={gi ? "mt-1 border-t border-line pt-2" : ""}>
                  <p className="eyebrow px-3 pb-1 pt-2 !text-[11px] text-muted">{g.label}</p>
                  {g.items.map((it) => {
                    idx += 1;
                    const i = idx;
                    const on = i === active;
                    return (
                      <button
                        key={it.key}
                        id={`${listId}-${it.key}`}
                        type="button"
                        role="option"
                        aria-selected={on}
                        onMouseEnter={() => setActive(i)}
                        onClick={() => router.push(it.href)}
                        className={`flex w-full items-center gap-3 rounded-[6px] px-3 py-2.5 text-left transition-colors ${on ? "bg-pale" : ""}`}
                      >
                        {it.logo ? (
                          <img src={it.logo} alt="" className="h-8 w-8 shrink-0 rounded-full border bg-white object-cover" style={{ borderColor: it.color }} />
                        ) : (
                          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full" style={{ background: it.color }} />
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[15px] font-semibold text-ink">{it.title}</span>
                          <span className="block truncate text-xs text-muted">{it.meta}</span>
                        </span>
                        {on && <span className="hidden text-xs font-semibold text-brand sm:inline">↵ Open</span>}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
