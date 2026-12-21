"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaArrowLeft, FaSignOutAlt, FaBars, FaTimes } from "react-icons/fa";
import { linksFor } from "@/components/dashboard/menu";

// Figma "Dashboard shell" option B: a slim navy icon rail. Hovering or
// focusing the rail slides out a flyout with the labels, over the page, so the
// content never jumps. On phones it becomes a top bar with a drawer.

const EASE = [0.22, 1, 0.36, 1];

function isActive(pathname, href, links) {
  if (pathname === href) return true;
  // A section stays lit on its sub-pages, unless a longer link matches better.
  if (!pathname.startsWith(href + "/")) return false;
  return !links.some((l) => l.href !== href && l.href.length > href.length && (pathname === l.href || pathname.startsWith(l.href + "/")));
}

const roleLabel = (r) => (r || "dashboard").replace(/_/g, " ");

export default function Sidebar({ userRole }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const links = linksFor(userRole, session?.user);
  const subtitle =
    (userRole === "club_head" && session?.user?.club_name) ||
    (userRole === "contingent_leader" && session?.user?.contingent_name) ||
    null;

  useEffect(() => setDrawer(false), [pathname]);

  const Item = ({ link, labelled }) => {
    const active = isActive(pathname, link.href, links);
    const Icon = link.icon;
    return (
      <Link
        href={link.href}
        aria-label={labelled ? undefined : link.name}
        aria-current={active ? "page" : undefined}
        className={`group relative flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors duration-200 ${
          active ? "text-[#fff]" : "text-[#fff]/65 hover:bg-[#fff]/10 hover:text-[#fff]"
        }`}
      >
        {active && (
          <motion.span
            layoutId={labelled ? "rail-active-label" : "rail-active"}
            className="absolute inset-0 rounded-lg bg-brand"
            transition={{ type: "spring", stiffness: 420, damping: 36 }}
          />
        )}
        <Icon className="relative shrink-0 text-[17px] transition-transform duration-300 group-hover:scale-110" />
        {labelled && <span className="relative truncate">{link.name}</span>}
      </Link>
    );
  };

  const Footer = ({ labelled }) => (
    <div className="space-y-1 border-t border-[#fff]/10 p-3">
      <Link href="/" aria-label={labelled ? undefined : "Back to website"} className="flex h-10 items-center gap-3 rounded-lg px-3 text-sm text-[#fff]/65 transition hover:bg-[#fff]/10 hover:text-[#fff]">
        <FaArrowLeft className="shrink-0 text-sm" />
        {labelled && <span>Back to website</span>}
      </Link>
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/" })}
        aria-label={labelled ? undefined : "Log out"}
        className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm text-[#ffb4b4] transition hover:bg-[#ff6b6b]/15"
      >
        <FaSignOutAlt className="shrink-0 text-sm" />
        {labelled && <span>Log out</span>}
      </button>
    </div>
  );

  const Brand = ({ labelled }) => (
    <div className="flex h-20 items-center gap-3 border-b border-[#fff]/10 px-3">
      <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-[#fff] p-1">
        <Image src="/main_logo.png" alt="Student's Gymkhana" fill sizes="40px" className="object-contain p-1" />
      </span>
      {labelled && (
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-[#fff]">Gymkhana portal</span>
          <span className="block truncate text-xs capitalize text-[#fff]/60">{subtitle || roleLabel(userRole)}</span>
        </span>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop rail + flyout */}
      <div
        className="relative z-40 hidden w-[72px] shrink-0 md:block"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocusCapture={() => setOpen(true)}
        onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      >
        <aside className="flex h-full w-[72px] flex-col bg-navy">
          <Brand />
          <nav className="flex-1 space-y-1 overflow-y-auto p-3 [scrollbar-width:none]" aria-label="Dashboard">
            {links.map((l) => <Item key={l.href} link={l} />)}
          </nav>
          <Footer />
        </aside>
        <AnimatePresence>
          {open && (
            <motion.aside
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -12 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="absolute inset-y-0 left-0 flex w-64 flex-col bg-navy shadow-[8px_0_32px_rgba(7,35,75,0.35)]"
            >
              <Brand labelled />
              <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Dashboard (labels)">
                {links.map((l, i) => (
                  <motion.div key={l.href} initial={reduce ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.02 * i, duration: 0.2 }}>
                    <Item link={l} labelled />
                  </motion.div>
                ))}
                {links.length === 0 && <p className="px-3 py-6 text-sm text-[#fff]/60">No access</p>}
              </nav>
              <Footer labelled />
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile top bar + drawer */}
      <div className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between bg-navy px-4 md:hidden">
        <span className="flex items-center gap-2 text-sm font-semibold text-[#fff]">
          <span className="relative h-8 w-8 overflow-hidden rounded-md bg-[#fff]"><Image src="/main_logo.png" alt="" fill sizes="32px" className="object-contain p-0.5" /></span>
          Gymkhana portal
        </span>
        <button type="button" onClick={() => setDrawer(true)} aria-label="Open menu" className="grid h-10 w-10 place-items-center rounded-lg text-[#fff] hover:bg-[#fff]/10">
          <FaBars />
        </button>
      </div>
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-navy/50 backdrop-blur-sm md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-navy shadow-2xl md:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <div className="relative">
                <Brand labelled />
                <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-[#fff] hover:bg-[#fff]/10">
                  <FaTimes />
                </button>
              </div>
              <nav className="flex-1 space-y-1 overflow-y-auto p-3">
                {links.map((l) => <Item key={l.href} link={l} labelled />)}
              </nav>
              <Footer labelled />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
