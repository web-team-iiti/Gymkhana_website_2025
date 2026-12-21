"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import NavbarLinks from "./NavbarLinks";
import NavbarAuth from "./NavbarAuth";
import HomeHeader from "./HomeHeader";

// Site header from the redesign ("Site header / Desktop"):
//   1. white brand bar with Portal login   2. navy nav bar (no utility bar)
// On the home page a separate, cleaner header (HomeHeader) sits over the hero
// video. On every other page the nav bar is sticky.

const Navbar = () => {
  const pathname = usePathname();
  const overlay = pathname === "/";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDocked, setIsDocked] = useState(false);

  // Home only: dock the nav bar once the brand rows have scrolled away.
  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setIsDocked(window.scrollY > 88);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  // Close the mobile menu on route change.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const solidNav = !overlay || isDocked;

  // Home page: clean transparent header over the video (iiti.ac.in style).
  if (overlay) return <HomeHeader />;

  return (
    <>
      <div
        className={
          overlay
            ? "absolute inset-x-0 top-0 z-40 text-white"
            : "relative z-40 bg-white text-ink"
        }
      >
        {/* 1. Brand bar */}
        <div className="h-[5.5rem]">
          <div className="container-site flex h-full items-center justify-between gap-4">
            <Link href="/" className="group flex min-w-0 items-center gap-3 sm:gap-4">
              <Image
                src="/main_logo.png"
                width={52}
                height={52}
                className={`h-11 w-11 shrink-0 rounded-full object-contain p-0.5 sm:h-[3.25rem] sm:w-[3.25rem] ${
                  overlay ? "bg-white/90" : "bg-pale"
                }`}
                alt="IIT Indore Students' Gymkhana"
                priority
              />
              <span className="flex min-w-0 flex-col leading-tight">
                <span
                  lang="hi"
                  className={`truncate font-deva text-[11px] sm:text-[13px] ${
                    overlay ? "text-white/85" : "text-muted"
                  }`}
                >
                  छात्र जिमखाना · भारतीय प्रौद्योगिकी संस्थान इंदौर
                </span>
                <span className="truncate text-lg font-bold tracking-tight sm:text-2xl">
                  Students&apos; Gymkhana, IIT Indore
                </span>
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <div className="hidden md:block">
                <NavbarAuth />
              </div>
              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen((v) => !v)}
                type="button"
                aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMenuOpen}
                aria-controls="site-nav"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-[3px] border md:hidden ${
                  overlay ? "border-white/40 text-white" : "border-line text-ink"
                }`}
              >
                <svg className="h-5 w-5" aria-hidden="true" fill="none" viewBox="0 0 17 14">
                  {isMenuOpen ? (
                    <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M2 1l13 12M15 1L2 13" />
                  ) : (
                    <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Navigation bar */}
      <nav
        id="site-nav"
        aria-label="Main"
        className={`z-50 w-full text-white transition-colors duration-300 ${
          overlay
            ? isDocked
              ? "fixed left-0 top-0 bg-navy shadow-lg shadow-black/20"
              : "absolute left-0 top-[5.5rem] border-y border-white/15"
            : "sticky top-0 bg-navy"
        } ${isMenuOpen ? "block" : "hidden md:block"}`}
      >
        <div className="container-site">
          <ul
            className={`flex flex-col gap-1 py-3 text-[15px] font-medium md:h-[2.9rem] md:flex-row md:items-stretch md:gap-8 md:py-0 ${
              !solidNav && isMenuOpen ? "bg-navy/95 -mx-5 px-5 md:mx-0 md:bg-transparent md:px-0" : ""
            }`}
          >
            <NavbarLinks setIsMenuOpen={setIsMenuOpen} />
            <li className="mt-2 md:hidden">
              <NavbarAuth onNavigate={() => setIsMenuOpen(false)} />
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
