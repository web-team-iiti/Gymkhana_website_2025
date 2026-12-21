"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";

// Main navigation items. Dropdowns follow the "Overlay · Clubs menu" and
// "Overlay · IBCC menu" frames: white panel, eyebrow title, item + subtitle.
export const MENUS = {
  councils: {
    title: "Councils",
    items: [
      { label: "Technical", sub: "Science and Technology Council", href: "/councils/technical" },
      { label: "Sports", sub: "Sports Council", href: "/councils/sports" },
      { label: "Cultural", sub: "Cultural Council", href: "/councils/cultural" },
      { label: "All councils", sub: "Academic, Outreach and more", href: "/#councils" },
    ],
  },
  clubs: {
    title: "Clubs",
    items: [
      { label: "Technical clubs", sub: "Science and Technology Council", href: "/club/technical" },
      { label: "Cultural clubs", sub: "Cultural Council", href: "/club/cultural" },
      { label: "Sports clubs", sub: "Sports Council", href: "/club/sports" },
    ],
  },
  ibcc: {
    title: "IBCC",
    items: [
      { label: "Leaderboard", sub: "Current standings", href: "/ibcc/leaderboard" },
      { label: "Schedule", sub: "Fixtures and venues", href: "/ibcc/schedule" },
    ],
  },
};

const NavItem = ({ href, active, children, onClick }) => (
  <li className="relative flex">
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`flex w-full items-center py-2 md:py-0 ${active ? "font-semibold" : "text-white/90 hover:text-white"}`}
    >
      {children}
    </Link>
    {active && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-[3px] bg-white md:block" />}
  </li>
);

const Dropdown = ({ id, active, open, setOpen, closeAll }) => {
  const menu = MENUS[id];
  const reduce = useReducedMotion();
  const isOpen = open === id;

  return (
    <li
      className="relative flex flex-col md:flex-row"
      onMouseEnter={() => window.matchMedia("(min-width: 768px)").matches && setOpen(id)}
      onMouseLeave={() => window.matchMedia("(min-width: 768px)").matches && setOpen(null)}
    >
      <button
        type="button"
        onClick={() => setOpen(isOpen ? null : id)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className={`flex items-center gap-1 py-2 text-left md:py-0 ${active ? "font-semibold" : "text-white/90 hover:text-white"}`}
      >
        {menu.title}
        <span aria-hidden="true" className={`text-[10px] transition-transform ${isOpen ? "rotate-180" : ""}`}>▾</span>
      </button>
      {active && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-[3px] bg-white md:block" />}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="z-50 md:absolute md:left-0 md:top-full md:w-72 md:pt-0"
          >
            <div className="mb-2 border-l-2 border-white/30 pl-4 md:mb-0 md:rounded-b-[4px] md:border md:border-line md:bg-white md:p-2 md:pl-2 md:text-ink md:shadow-xl md:shadow-navy/15">
              <p className="eyebrow hidden px-3 pb-1 pt-2 text-muted md:block">{menu.title}</p>
              <ul>
                {menu.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeAll}
                      className="block rounded-[3px] px-0 py-2 md:px-3 md:hover:bg-pale"
                    >
                      <span className="block text-[15px] font-semibold">
                        {item.label} <span aria-hidden="true">→</span>
                      </span>
                      <span className="block text-xs text-white/70 md:text-muted">{item.sub}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
};

const NavbarLinks = ({ setIsMenuOpen }) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(null);
  const rootRef = useRef(null);

  const isActive = (path) => pathname === path;
  const closeAll = () => {
    setOpen(null);
    setIsMenuOpen?.(false);
  };

  // Close dropdowns on outside click / Escape
  useEffect(() => {
    const onDown = (e) => {
      const nav = rootRef.current?.closest("nav");
      if (nav && !nav.contains(e.target)) setOpen(null);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <NavItem href="/" active={isActive("/")} onClick={closeAll}>
        <span ref={rootRef}>Home</span>
      </NavItem>
      <Dropdown id="councils" active={pathname.startsWith("/councils")} open={open} setOpen={setOpen} closeAll={closeAll} />
      <Dropdown id="clubs" active={pathname.startsWith("/club")} open={open} setOpen={setOpen} closeAll={closeAll} />
      <NavItem href="/events" active={pathname.startsWith("/events")} onClick={closeAll}>
        Events
      </NavItem>
      <Dropdown id="ibcc" active={pathname.startsWith("/ibcc")} open={open} setOpen={setOpen} closeAll={closeAll} />
      <NavItem href="/members" active={isActive("/members")} onClick={closeAll}>
        Members
      </NavItem>
      <NavItem href="/constitution" active={isActive("/constitution")} onClick={closeAll}>
        Constitution
      </NavItem>
      <NavItem href="/contact" active={isActive("/contact")} onClick={closeAll}>
        Contact
      </NavItem>
    </>
  );
};

export default NavbarLinks;
