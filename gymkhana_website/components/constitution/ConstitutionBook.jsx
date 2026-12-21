"use client";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Figma "Constitution contents" option A (sticky sidebar with progress) joined
// with "Article reader" option E (a book with a real page turn).
// Every article is one spread: the left page carries its chapter, the right
// page its clauses. The sidebar is the book's table of contents.
//
// Page turn: the reader "takes" the bottom outer corner and pulls it over the
// spine. The bottom of the sheet leads, the top follows a little behind, and
// the crease is shaded so the paper looks curved (see drawFold below).

function useWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
}

const EASE = [0.22, 1, 0.36, 1];
const TURN_MS = 1300;
const PAPER = "bg-[#fdfbf6]";

function LeftPage({ s, no, className = "" }) {
  return (
    <div className={`relative flex h-full flex-col p-6 sm:p-8 ${PAPER} ${className}`}>
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-12 bg-gradient-to-l from-black/[0.12] to-transparent md:block" />
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">{s.ch.chapterNum}</p>
      <h3 className="mt-2 text-2xl font-bold leading-tight text-ink sm:text-3xl">{s.ch.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{s.ch.summary}</p>
      {s.ch.articles.length > 1 && (
        <ol className="mt-6 space-y-2 text-sm">
          {s.ch.articles.map((a, ai) => (
            <li key={a.articleNum} className={`flex gap-3 ${ai === s.ai ? "font-semibold text-ink" : "text-muted"}`}>
              <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${ai === s.ai ? "bg-brand" : "bg-line"}`} />
              <span>{a.articleNum}: {a.heading}</span>
            </li>
          ))}
        </ol>
      )}
      <p className="mt-auto pt-8 text-xs text-muted">{no}</p>
    </div>
  );
}

function RightPage({ s, no, className = "" }) {
  return (
    <div className={`relative flex h-full flex-col p-6 sm:p-8 ${PAPER} ${className}`}>
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-12 bg-gradient-to-r from-black/[0.12] to-transparent md:block" />
      <p className="text-xs font-semibold text-muted">{s.art.articleNum}</p>
      <h4 className="mt-1 text-xl font-semibold text-ink">{s.art.heading}</h4>
      <ol className="mt-5 space-y-4 text-[15px] leading-relaxed text-ink/90">
        {s.art.clauses.map((cl, i) => (
          <li key={i} className="flex gap-3">
            <span className="shrink-0 font-semibold text-brand">§{i + 1}</span>
            <span>{cl}</span>
          </li>
        ))}
      </ol>
      {s.art.amendmentNote && (
        <p className="mt-6 rounded-lg bg-pale px-4 py-3 text-xs leading-relaxed text-muted">{s.art.amendmentNote}</p>
      )}
      <p className="mt-auto pt-8 text-right text-xs text-muted">{no}</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// The fold. The reader takes the outer bottom corner and pulls it across the
// spine. The crease is the line halfway between where the corner started and
// where it is now, so the bottom of the sheet always leads and the top follows
// a little later, the way paper does. Everything beyond the crease is flipped
// over it (a mirror transform), and shading along the crease makes the sheet
// look curved rather than flat.
const LIFT = 0.22; // how far the corner rises off the bottom edge mid-turn, as a share of page height

// Clip the page rectangle by half-planes, each [nx, ny, c] keeping nx*x + ny*y >= c.
function clipRect(W, H, planes) {
  let pts = [[0, 0], [W, 0], [W, H], [0, H]];
  for (const [nx, ny, c] of planes) {
    const side = ([x, y]) => nx * x + ny * y - c;
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const sa = side(a);
      const sb = side(b);
      if (sa >= 0) out.push(a);
      if ((sa >= 0) !== (sb >= 0)) {
        const k = sa / (sa - sb);
        out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
      }
    }
    pts = out;
    if (pts.length < 3) break;
  }
  return pts.length < 3 ? "polygon(0 0, 0 0, 0 0)" : `polygon(${pts.map(([x, y]) => `${x.toFixed(2)}px ${y.toFixed(2)}px`).join(", ")})`;
}

function placeBand(el, M, angle, D, background) {
  if (!el) return;
  el.style.width = `${D}px`;
  el.style.height = `${D * 2}px`;
  el.style.transform = `translate(${M[0]}px, ${M[1]}px) rotate(${angle}rad) translateY(${-D}px)`;
  el.style.background = background;
}

function drawFold(t, W, H, dir, els) {
  const { front, back, frontShade, backShade, underShade } = els;
  if (!front || !back) return;
  const sweep = Math.PI * t;
  // Forward turns pull the right page's bottom-right corner (spine on its left).
  // Backward turns pull the left page's bottom-left corner (spine on its right).
  const O = dir === 1 ? [W, H] : [0, H];
  const P = [
    dir === 1 ? W * Math.cos(sweep) : W - W * Math.cos(sweep),
    // The corner rises a little as it is lifted. That tilts the crease, so the
    // bottom of the sheet leads and the top trails behind it.
    H - LIFT * H * Math.sin(sweep),
  ];
  const dx = O[0] - P[0];
  const dy = O[1] - P[1];
  const len = Math.hypot(dx, dy);
  if (len < 0.5) {
    front.style.clipPath = "none";
    back.style.clipPath = "polygon(0 0, 0 0, 0 0)";
    return;
  }
  const n = [dx / len, dy / len];
  const M = [(O[0] + P[0]) / 2, (O[1] + P[1]) / 2];
  const k = M[0] * n[0] + M[1] * n[1];
  // Mirror across the crease: x' = x - 2((x - M) . n) n
  const a = 1 - 2 * n[0] * n[0];
  const b = -2 * n[0] * n[1];
  const d = 1 - 2 * n[1] * n[1];
  const e = 2 * k * n[0];
  const f = 2 * k * n[1];
  front.style.clipPath = clipRect(W, H, [[-n[0], -n[1], -k]]);
  // The flap is the part beyond the crease. It is never trimmed, so as the
  // sheet swings over, its top corner rises past the cover and stays in view.
  back.style.clipPath = clipRect(W, H, [[n[0], n[1], k]]);
  back.style.transform = `matrix(${a}, ${b}, ${b}, ${d}, ${e}, ${f})`;

  const lift = Math.sin(sweep); // 0 flat, 1 standing up
  const D = Math.hypot(W, H) * 2;
  const ang = Math.atan2(n[1], n[0]);
  // Curl on the flap: dark in the crease, a soft highlight where the paper rolls, then even.
  placeBand(
    backShade,
    M,
    ang,
    D,
    `linear-gradient(to right, rgba(0,0,0,${0.08 + 0.22 * lift}) 0px, rgba(0,0,0,${0.06 * lift}) ${24 + 30 * lift}px, rgba(255,255,255,${0.3 * lift}) ${60 + 50 * lift}px, rgba(0,0,0,${0.05 * lift}) ${180 + 120 * lift}px, rgba(0,0,0,0) ${320 + 120 * lift}px)`
  );
  // The flat part of the page darkens just in front of the crease.
  placeBand(frontShade, M, ang + Math.PI, D, `linear-gradient(to right, rgba(0,0,0,${0.22 * lift}) 0px, rgba(0,0,0,0) ${30 + 40 * lift}px)`);
  // The lifted flap throws a shadow on the page being uncovered.
  placeBand(underShade, M, ang, D, `linear-gradient(to right, rgba(0,0,0,${0.35 * lift}) 0px, rgba(0,0,0,${0.12 * lift}) ${40 + 60 * lift}px, rgba(0,0,0,0) ${120 + 140 * lift}px)`);
}

export default function ConstitutionBook({ chapters }) {
  const spreads = useMemo(
    () => chapters.flatMap((ch, ci) => ch.articles.map((art, ai) => ({ ch, ci, art, ai }))),
    [chapters]
  );
  const [index, setIndex] = useState(0);
  const [turning, setTurning] = useState(null); // { from, to, dir }
  const [fadeKey, setFadeKey] = useState(0);
  const reduce = useReducedMotion();
  const wide = useWide();
  // The page turn is something the reader asks for by pressing Next, so it
  // plays even with reduced motion on; only narrow phones get the simple fade.
  const realTurn = wide;

  const leafRef = useRef(null);
  const frontRef = useRef(null);
  const backRef = useRef(null);
  const frontShadeRef = useRef(null);
  const backShadeRef = useRef(null);
  const underShadeRef = useRef(null);

  const go = useCallback(
    (to) => {
      const next = Math.max(0, Math.min(spreads.length - 1, to));
      if (next === index || turning) return;
      if (!realTurn) {
        setIndex(next);
        setFadeKey((k) => k + 1);
        return;
      }
      setTurning({ from: index, to: next, dir: next > index ? 1 : -1 });
    },
    [spreads.length, index, turning, realTurn]
  );

  // Drive the corner-led fold once the turning layers are on screen.
  useLayoutEffect(() => {
    if (!turning) return;
    const box = leafRef.current;
    if (!box) return;
    const W = box.offsetWidth;
    const H = box.offsetHeight;
    const draw = (t) =>
      drawFold(t, W, H, turning.dir, {
        front: frontRef.current,
        back: backRef.current,
        frontShade: frontShadeRef.current,
        backShade: backShadeRef.current,
        underShade: underShadeRef.current,
      });
    draw(0);
    const controls = animate(0, 1, {
      duration: TURN_MS / 1000,
      ease: [0.45, 0.05, 0.3, 1],
      onUpdate: draw,
      onComplete: () => {
        setIndex(turning.to);
        setTurning(null);
      },
    });
    return () => controls.stop();
  }, [turning]);

  const s = spreads[turning ? turning.to : index];
  const progress = (((turning ? turning.to : index) + 1) / spreads.length) * 100;
  const pageNo = (i, side) => i * 2 + (side === "L" ? 1 : 2);

  const onKey = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
  };

  // What lies flat while a leaf is turning.
  let staticLeft = index;
  let staticRight = index;
  if (turning) {
    if (turning.dir === 1) { staticLeft = turning.from; staticRight = turning.to; }
    else { staticLeft = turning.to; staticRight = turning.from; }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
      {/* Sticky contents */}
      <aside className="lg:sticky lg:top-[136px] lg:self-start">
        <div className="rounded-xl border border-line bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs font-medium text-muted">
            <span>Contents</span>
            <span>{(turning ? turning.to : index) + 1} / {spreads.length}</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-pale">
            <motion.div className="h-full rounded-full bg-brand" animate={{ width: `${progress}%` }} transition={{ duration: 0.4, ease: EASE }} />
          </div>
          <nav aria-label="Constitution contents" className="mt-4 max-h-[60vh] space-y-1 overflow-y-auto pr-1 lg:max-h-[calc(100vh-260px)]">
            {chapters.map((ch, ci) => {
              const first = spreads.findIndex((x) => x.ci === ci);
              const open = s.ci === ci;
              return (
                <div key={ch.id}>
                  <button
                    type="button"
                    onClick={() => go(first)}
                    aria-current={open ? "true" : undefined}
                    className={`relative w-full rounded-lg px-3 py-2 text-left text-sm transition ${open ? "text-brand" : "text-ink hover:bg-pale"}`}
                  >
                    {open && <motion.span layoutId="toc-active" className="absolute inset-0 rounded-lg bg-pale" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                    <span className="relative block text-[11px] font-semibold uppercase tracking-wide text-muted">{ch.chapterNum}</span>
                    <span className="relative block font-medium leading-snug">{ch.title}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && ch.articles.length > 1 && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="ml-4 overflow-hidden border-l border-line"
                      >
                        {ch.articles.map((a, ai) => (
                          <li key={a.articleNum}>
                            <button
                              type="button"
                              onClick={() => go(first + ai)}
                              className={`-ml-px block w-full border-l-2 py-1.5 pl-3 text-left text-xs transition ${s.ai === ai ? "border-brand font-semibold text-brand" : "border-transparent text-muted hover:text-ink"}`}
                            >
                              {a.articleNum} · {a.heading}
                            </button>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Book */}
      <div>
        <div
          tabIndex={0}
          onKeyDown={onKey}
          aria-label="Constitution reader. Use the left and right arrow keys to turn pages."
          className="relative rounded-2xl bg-navy p-3 shadow-2xl outline-none ring-brand/40 focus-visible:ring-4 sm:p-4"
        >
          {realTurn ? (
            <div className="relative grid min-h-[560px] grid-cols-2 rounded-lg">
              {/* page edges peeking out under the open spread */}
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-1.5 left-1 right-1 h-2 rounded-b-lg bg-[#e9e2d2]" />
              <LeftPage s={spreads[staticLeft]} no={pageNo(staticLeft, "L")} className="rounded-l-lg" />
              <RightPage s={spreads[staticRight]} no={pageNo(staticRight, "R")} className="rounded-r-lg" />

              {turning && (
                <div
                  ref={leafRef}
                  className={`absolute inset-y-0 w-1/2 ${turning.dir === 1 ? "right-0" : "left-0"}`}
                  style={{ zIndex: 5 }}
                >
                  {/* shadow the lifted flap casts on the page it uncovers */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div ref={underShadeRef} className="absolute left-0 top-0" style={{ transformOrigin: "0 0" }} />
                  </div>
                  {/* front: the part of the page you were reading that is still flat */}
                  <div ref={frontRef} className="absolute inset-0 overflow-hidden">
                    {turning.dir === 1 ? (
                      <RightPage s={spreads[turning.from]} no={pageNo(turning.from, "R")} className="rounded-r-lg" />
                    ) : (
                      <LeftPage s={spreads[turning.from]} no={pageNo(turning.from, "L")} className="rounded-l-lg" />
                    )}
                    <div ref={frontShadeRef} aria-hidden="true" className="pointer-events-none absolute left-0 top-0" style={{ transformOrigin: "0 0" }} />
                  </div>
                  {/* back: the folded-over flap, showing the reverse of the sheet.
                      The wrapper's drop shadow lifts it off the cover where it
                      swings out past the book. */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{ filter: "drop-shadow(0 10px 18px rgba(7,35,75,0.28)) drop-shadow(0 2px 4px rgba(7,35,75,0.18))" }}
                  >
                  <div
                    ref={backRef}
                    className="absolute inset-0 overflow-hidden"
                    style={{ transformOrigin: "0 0", clipPath: "polygon(0 0, 0 0, 0 0)" }}
                  >
                    <div className="absolute inset-0" style={{ transform: "scaleX(-1)" }}>
                      {turning.dir === 1 ? (
                        <LeftPage s={spreads[turning.to]} no={pageNo(turning.to, "L")} />
                      ) : (
                        <RightPage s={spreads[turning.to]} no={pageNo(turning.to, "R")} />
                      )}
                    </div>
                    <div ref={backShadeRef} aria-hidden="true" className="pointer-events-none absolute left-0 top-0" style={{ transformOrigin: "0 0" }} />
                  </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={fadeKey}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="overflow-hidden rounded-lg"
              >
                <LeftPage s={spreads[index]} no={pageNo(index, "L")} />
                <div className="border-t border-line">
                  <RightPage s={spreads[index]} no={pageNo(index, "R")} />
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} className="btn btn-secondary disabled:opacity-40">
            <FaChevronLeft className="text-xs" /> Previous
          </button>
          <p className="hidden text-sm text-muted sm:block">Use the arrow keys to turn pages</p>
          <button type="button" onClick={() => go(index + 1)} disabled={index === spreads.length - 1} className="btn btn-primary disabled:opacity-40">
            Next <FaChevronRight className="text-xs" />
          </button>
        </div>
      </div>
    </div>
  );
}
