"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

/*
  Our councils: expanding panels (Figma redesign, option C).

  Desktop (lg+): five tall panels in a row. The active panel grows (flex-grow,
  450ms) to show the logo, description and CTA; the others collapse to 150px
  strips with logo and vertical name. Hover / keyboard focus opens a panel.
  The panels auto-cycle every 6s until the user interacts, and pause while the
  section is off-screen. Reduced motion: no auto-cycle, no easing.

  Mobile / tablet: vertical accordion, tap a council to open it.
*/

const councils = [
  {
    id: 1,
    color: "#1f7a4d",
    icon: "/snt.jpg",
    title: "Science and Technology Council",
    shortTitle: "Science & Tech",
    short: "Technical clubs, hackathons and project funding.",
  },
  {
    id: 2,
    color: "#a66a00",
    icon: "/acad.jpg",
    title: "Academic Council",
    shortTitle: "Academic",
    short: "Academic affairs, feedback and student mentorship.",
  },
  {
    id: 3,
    color: "#1e6fb8",
    icon: "/gym.jpg",
    title: "Sports Council",
    shortTitle: "Sports",
    short: "Sports clubs, inter-IIT teams and campus leagues.",
  },
  {
    id: 4,
    color: "#b33a3a",
    icon: "/cult.jpg",
    title: "Cultural Council",
    shortTitle: "Cultural",
    short: "Music, dance, drama, fine arts and literary clubs.",
  },
  {
    id: 5,
    color: "#6b3fa0",
    icon: "/alumni.jpeg",
    title: "Outreach and Alumni Council",
    shortTitle: "Outreach & Alumni",
    short: "Alumni connect, outreach and community initiatives.",
  },
];

const NAVY = "#07234b";
const EASE = "cubic-bezier(.3,.7,.2,1)"; // smooth ease-out for the width change
const EASE_OUT = "cubic-bezier(.2,.8,.2,1)";
const CYCLE_MS = 6000;

const styles = `
  .council-row { --council-collapsed: 112px; --council-open: 460px; }
  @media (min-width: 1280px) { .council-row { --council-collapsed: 150px; --council-open: 600px; } }

  /* Width: the hovered panel grows, the others shrink */
  .council-panel { transition: flex-grow 650ms ${EASE}, flex-basis 650ms ${EASE}, box-shadow 650ms ${EASE}; }

  /* Collapsed face fades out quickly, comes back with a short delay */
  .council-collapsed { transition: opacity 300ms ease 250ms; }
  .council-open .council-collapsed { opacity: 0; pointer-events: none; transition: opacity 180ms ease; }

  /* Open face: gradient wipes in from the left while the panel grows; on close it fades out */
  @keyframes councilWipe { from { clip-path: inset(0 100% 0 0 round 20px); } to { clip-path: inset(0 0 0 0 round 20px); } }
  .council-expanded { pointer-events: none; opacity: 0; transition: opacity 450ms ease; }
  .council-open .council-expanded { pointer-events: auto; opacity: 1; transition: opacity 150ms ease; animation: councilWipe 650ms ${EASE} both; }

  /* Open content reveals in sequence (delay set per item with --d) */
  .council-reveal { opacity: 0; transform: translateY(18px); transition: opacity 200ms ease, transform 200ms ease; }
  .council-open .council-reveal { opacity: 1; transform: none; transition: opacity 450ms ease var(--d, 0ms), transform 600ms ${EASE_OUT} var(--d, 0ms); }
  .council-num { opacity: 0; transform: translateX(-28px); transition: opacity 200ms ease, transform 200ms ease; }
  .council-open .council-num { opacity: 1; transform: none; transition: opacity 500ms ease 200ms, transform 700ms ${EASE_OUT} 200ms; }
  .council-logo { opacity: 0; transform: scale(.55) rotate(-25deg); transition: opacity 200ms ease, transform 200ms ease; }
  .council-open .council-logo { opacity: 1; transform: none; transition: opacity 400ms ease 280ms, transform 800ms cubic-bezier(.34,1.56,.64,1) 280ms; }

  @keyframes councilRings { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  .council-rings { animation: councilRings 60s linear infinite; }

`;

// Animations always play (Windows "Animation effects" off would otherwise
// switch them off). Kept as a hook so it can be changed in one place.
function usePrefersReducedMotion() {
  return false;
}

function Logo({ src, alt, size, ring, ringWidth = 2, glow = false }) {
  return (
    <span
      className="block shrink-0 overflow-hidden rounded-full bg-white"
      style={{
        width: size,
        height: size,
        boxShadow: `0 0 0 ${ringWidth}px ${ring}${glow ? `, 0 14px 30px -8px rgba(7,35,75,0.45)` : ""}`,
      }}
    >
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </span>
  );
}

function Cta({ href, label = "Explore council", tabIndex }) {
  return (
    <Link
      href={href}
      tabIndex={tabIndex}
      className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-navy transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {label} <span aria-hidden="true">→</span>
    </Link>
  );
}

// --- Desktop panel ---
function Panel({ council, index, open, onActivate }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <div
      className={`council-panel relative min-w-0 overflow-hidden rounded-[20px] ${open ? "council-open" : ""}`}
      style={{
        flexGrow: open ? 1 : 0,
        flexBasis: "var(--council-collapsed)",
        flexShrink: 0,
        boxShadow: open ? `0 24px 48px -12px ${council.color}59` : "none",
      }}
      onMouseEnter={onActivate}
      onFocus={onActivate}
    >
      {/* Collapsed background + content */}
      <div className="council-collapsed absolute inset-0 rounded-[20px] border border-line bg-white">
        <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: council.color }} />
        <span
          className="absolute inset-x-0 bottom-0 h-[300px]"
          style={{ background: `linear-gradient(180deg, ${council.color}00, ${council.color}1f)` }}
        />
        <Link
          href={council.href}
          tabIndex={open ? -1 : 0}
          aria-label={council.title}
          className="absolute inset-0 flex flex-col items-center pt-9 focus-visible:outline-none"
        >
          <Logo src={council.icon} alt="" size={72} ring={council.color} />
          <span
            className="mt-6 flex-1 whitespace-nowrap text-[1.35rem] font-bold text-ink"
            style={{ writingMode: "vertical-rl" }}
          >
            {council.shortTitle}
          </span>
          <span className="flex w-full items-center justify-between px-6 pb-5 pt-4">
            <span className="eyebrow text-muted">{num}</span>
            <span aria-hidden="true" className="text-xl font-bold text-ink">+</span>
          </span>
        </Link>
      </div>

      {/* Expanded background + content (fixed inner width so text never reflows while the panel grows) */}
      <div
        className="council-expanded absolute inset-0 rounded-[20px] text-white"
        style={{ background: `linear-gradient(140deg, ${council.color} 0%, ${NAVY} 100%)` }}
        aria-hidden={!open}
      >
        <div className="pointer-events-none absolute -right-24 -top-28 h-[520px] w-[520px]">
          <div className="council-rings absolute inset-0">
            <span className="absolute inset-0 rounded-full border border-white/15" />
            <span className="absolute inset-[80px] rounded-full border border-white/10" />
            <span className="absolute inset-[160px] rounded-full border border-white/[0.08]" />
          </div>
        </div>
        <div className="absolute inset-y-0 left-0" style={{ width: "var(--council-open)" }}>
          <span className="council-num pointer-events-none absolute left-9 top-4 select-none text-[120px] font-bold leading-none text-white/15">
            {num}
          </span>
          <div className="council-logo absolute right-8 top-8 xl:right-12 xl:top-[70px]">
            <Logo src={council.icon} alt={`${council.title} logo`} size={150} ring="#ffffff" ringWidth={5} glow />
          </div>
          <div className="absolute bottom-10 left-10 right-10 flex flex-col gap-3.5">
            <p className="council-reveal eyebrow text-white/70" style={{ "--d": "300ms" }}>Council {num} / 05</p>
            <h3 className="council-reveal text-[1.75rem] font-bold leading-[1.15] tracking-tight xl:text-[2.25rem]" style={{ "--d": "380ms" }}>
              {council.title}
            </h3>
            <p className="council-reveal text-[1.15rem] leading-relaxed text-white/85" style={{ "--d": "460ms" }}>
              {council.short}
            </p>
            <div className="council-reveal mt-1" style={{ "--d": "540ms" }}>
              <Cta href={council.href} tabIndex={open ? 0 : -1} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Mobile accordion item ---
function AccordionItem({ council, index, open, onToggle }) {
  const num = String(index + 1).padStart(2, "0");
  const panelId = `council-acc-${council.id}`;
  return (
    <li
      className="council-acc overflow-hidden rounded-[16px] border transition-colors duration-300"
      style={{
        borderColor: open ? "transparent" : "var(--color-line)",
        background: open ? `linear-gradient(140deg, ${council.color} 0%, ${NAVY} 100%)` : "#ffffff",
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center gap-4 px-4 py-4 text-left"
        style={{ borderTop: open ? "none" : `4px solid ${council.color}` }}
      >
        <Logo src={council.icon} alt="" size={48} ring={open ? "#ffffff" : council.color} />
        <span className={`min-w-0 flex-1 text-base font-bold ${open ? "text-white" : "text-ink"}`}>{council.title}</span>
        <span aria-hidden="true" className={`text-xl font-bold ${open ? "text-white" : "text-ink"}`}>
          {open ? "−" : "+"}
        </span>
      </button>
      <div
        id={panelId}
        className="council-acc grid transition-[grid-template-rows] duration-300"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-3 px-4 pb-5 text-white">
            <p className="eyebrow text-white/70">Council {num} / 05</p>
            <p className="text-white/85">{council.short}</p>
            {open ? <Cta href={council.href} /> : null}
          </div>
        </div>
      </div>
    </li>
  );
}

// --- Main component (name kept so app/(public)/page.js needs no change) ---
export default function RadialMenu({ dbCouncils = [] }) {
  const merged = councils.map((c) => {
    const dbC = dbCouncils.find((db) => db.name === c.title);
    return { ...c, href: `/councils/${dbC ? dbC.id : c.id}` };
  });

  const [active, setActive] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (interacted || reduced || !visible) return;
    const t = setInterval(() => setActive((i) => (i + 1) % merged.length), CYCLE_MS);
    return () => clearInterval(t);
  }, [interacted, reduced, visible, merged.length]);

  const activate = useCallback((i) => {
    setInteracted(true);
    setActive(i);
  }, []);

  return (
    <>
      <style>{styles}</style>
      <section
        ref={sectionRef}
        id="councils"
        aria-labelledby="councils-heading"
        className="scroll-mt-16 bg-pale py-16 text-ink md:py-20"
      >
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-2 text-brand">Student Gymkhana</p>
              <h2
                id="councils-heading"
                className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-[3rem] sm:leading-[1.1]"
              >
                Our councils
              </h2>
            </div>
            <p className="max-w-[380px] text-base text-muted">
              Hover a council to open it. Each one runs its own clubs, events and teams.
            </p>
          </div>

          {/* Desktop: expanding panels */}
          <div className="council-row mt-10 hidden h-[470px] gap-3 lg:flex">
            {merged.map((c, i) => (
              <Panel key={c.id} council={c} index={i} open={active === i} onActivate={() => activate(i)} />
            ))}
          </div>

          {/* Mobile / tablet: accordion */}
          <ul className="mt-8 flex flex-col gap-3 lg:hidden">
            {merged.map((c, i) => (
              <AccordionItem
                key={c.id}
                council={c}
                index={i}
                open={active === i}
                onToggle={() => activate(active === i ? -1 : i)}
              />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
