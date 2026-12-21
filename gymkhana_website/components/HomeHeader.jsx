"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { MENUS } from "./NavbarLinks";

// Home-page header over the hero video (Figma "Option E · minimal"):
// logo + Hindi/English name on the left, an outlined Portal login and a white
// MENU button on the right. MENU opens a full-screen, see-through split-panel
// menu (Figma "Menu 1 · Split panel"): the video stays visible, blurred under
// a light navy tint. Big links on the left, quick access on the right.
const MAIN_LINKS = [
  { label: "Councils", href: "/#councils", subs: MENUS.councils.items.slice(0, 3).map((i, n) => ({ label: ["Technical", "Sports", "Cultural"][n], href: i.href })) },
  { label: "Clubs", href: "/club/technical", subs: MENUS.clubs.items.map((i) => ({ label: i.label.replace(" clubs", ""), href: i.href })) },
  { label: "Events", href: "/events" },
  { label: "IBCC", href: "/ibcc/leaderboard", subs: MENUS.ibcc.items.map((i) => ({ label: i.label, href: i.href })) },
  { label: "Members", href: "/members" },
  { label: "Constitution", href: "/constitution" },
  { label: "Contact", href: "/contact" },
];

const MORE_LINKS = [
  { label: "Announcements", href: "/#announcements" },
  { label: "Dev team", href: "/dev-team" },
];

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/iitindore/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/school/iit-indore/" },
  { label: "Facebook", href: "https://www.facebook.com/iitindore/" },
  { label: "X (Twitter)", href: "https://twitter.com/IITIOfficial" },
];

function MenuIcon({ open }) {
  return (
    <svg className="h-4 w-4" aria-hidden="true" fill="none" viewBox="0 0 18 14">
      {open ? (
        <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M3 1l12 12M15 1L3 13" />
      ) : (
        <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M2 1h14M2 7h14M2 13h14" />
      )}
    </svg>
  );
}

export default function HomeHeader() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // While the menu is open: lock page scroll, close on Escape, move focus in.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector("a")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const portal = session
    ? { label: "Dashboard", href: "/dashboard" }
    : { label: "Portal login", href: "/login" };
  const close = () => setOpen(false);

  const item = (i) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, delay: 0.06 + i * 0.04, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-white transition-[background-color,box-shadow,padding] duration-300 ${
          scrolled && !open ? "bg-navy/90 py-2 shadow-lg shadow-black/20 backdrop-blur-md" : "bg-transparent py-4 sm:py-5"
        }`}
      >
        <div className="container-site flex items-center justify-between gap-4">
          {/* Logo + bilingual name */}
          <Link href="/" onClick={close} className="flex min-w-0 items-center gap-3 sm:gap-5">
            <Image
              src="/main_logo.png"
              width={64}
              height={64}
              priority
              alt="IIT Indore Students' Gymkhana"
              className={`shrink-0 rounded-full object-contain transition-all duration-300 ${scrolled && !open ? "h-11 w-11" : "h-12 w-12 sm:h-16 sm:w-16"}`}
            />
            <span aria-hidden="true" className="hidden h-14 w-px bg-white/35 sm:block" />
            <span className="flex min-w-0 flex-col leading-tight drop-shadow-[0_1px_8px_rgba(7,35,75,0.45)]">
              <span lang="hi" className="truncate font-deva text-sm font-medium text-white/90 sm:text-[1.35rem]">
                छात्र जिमखाना, आईआईटी इंदौर
              </span>
              <span className="truncate text-base font-normal text-white sm:text-[1.6rem] sm:leading-9">
                Students&apos; Gymkhana, IIT Indore
              </span>
            </span>
          </Link>

          {/* Portal login + MENU */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              href={portal.href}
              onClick={close}
              className="hidden rounded-full border border-white/60 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-white hover:bg-white/10 sm:inline-flex"
            >
              {portal.label}
            </Link>
            <button
              ref={menuBtnRef}
              type="button"
              aria-expanded={open}
              aria-controls="home-full-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-navy shadow-lg shadow-black/20 transition-colors hover:bg-pale"
            >
              {open ? "Close" : "Menu"}
              <MenuIcon open={open} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen see-through split-panel menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="home-full-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-navy/45 text-white backdrop-blur-xl"
          >
            <div className="container-site grid min-h-full gap-12 pb-16 pt-32 sm:pt-40 lg:grid-cols-[1fr_auto_1fr] lg:gap-20">
              {/* Main links */}
              <nav aria-label="Main">
                <p className="eyebrow text-white/60">Menu</p>
                <ul className="mt-5 space-y-2 sm:space-y-3">
                  {MAIN_LINKS.map((l, i) => (
                    <motion.li key={l.label} {...item(i)}>
                      <Link
                        href={l.href}
                        onClick={close}
                        className="group inline-flex items-center gap-4 text-4xl font-bold leading-tight transition-colors hover:text-[#8fb4ea] focus-visible:text-[#8fb4ea] sm:text-5xl"
                      >
                        {l.label}
                        <span
                          aria-hidden="true"
                          className="-translate-x-2 text-3xl opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                        >
                          →
                        </span>
                      </Link>
                      {l.subs && (
                        <ul className="mb-2 mt-1 flex flex-wrap gap-x-6 gap-y-1 pl-0.5">
                          {l.subs.map((s) => (
                            <li key={s.href}>
                              <Link href={s.href} onClick={close} className="text-base font-medium text-white/75 hover:text-white hover:underline underline-offset-4">
                                {s.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <span aria-hidden="true" className="hidden w-px bg-white/20 lg:block" />

              {/* Quick access */}
              <div className="border-t border-white/20 pt-6 lg:mt-0">
                <motion.div {...item(2)}>
                  <p className="eyebrow text-white/70">Quick access</p>
                  <Link href={portal.href} onClick={close} className="btn mt-4 rounded-full bg-white px-6 text-navy hover:bg-pale">
                    {portal.label} <span aria-hidden="true">→</span>
                  </Link>
                </motion.div>

                <motion.div {...item(4)}>
                  <Link
                    href="/events"
                    onClick={close}
                    className="mt-8 block max-w-lg rounded-[20px] border border-white/20 bg-white/10 p-6 transition-colors hover:bg-white/15"
                  >
                    <p className="eyebrow text-white/70">Next up</p>
                    <p className="mt-2 text-2xl font-bold">Upcoming events this month</p>
                    <p className="mt-6 text-[15px] text-white/80">
                      See what the councils and clubs have planned <span aria-hidden="true">→</span>
                    </p>
                  </Link>
                </motion.div>

                <motion.div {...item(6)} className="mt-10 grid max-w-lg gap-8 sm:grid-cols-2">
                  <div>
                    <p className="eyebrow text-white/70">More</p>
                    <ul className="mt-3 space-y-2">
                      {MORE_LINKS.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} onClick={close} className="font-medium hover:underline underline-offset-4">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="eyebrow text-white/70">Follow</p>
                    <ul className="mt-3 space-y-2">
                      {SOCIALS.map((s) => (
                        <li key={s.href}>
                          <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline underline-offset-4">
                            {s.label} <span aria-hidden="true">↗</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
