"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaPlus } from "react-icons/fa";
import { quickActionsFor } from "@/components/dashboard/menu";

// Figma "Activity & actions" option E: a floating + button. Pressing it dims
// the page and fans the role's quick actions out in a quarter circle.
export default function QuickActionsFab({ userRole }) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const actions = quickActionsFor(userRole, session?.user);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (actions.length === 0) return null;

  const R = 150;
  const n = actions.length;
  const pos = (i) => {
    // spread from straight up (90°) to straight left (180°)
    const a = ((90 + (n === 1 ? 45 : (90 * i) / (n - 1))) * Math.PI) / 180;
    return { x: Math.cos(a) * R, y: -Math.sin(a) * R };
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-navy/30 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
      <div className="fixed bottom-6 right-6 z-50 md:bottom-8 md:right-8">
        <AnimatePresence>
          {open &&
            actions.map((a, i) => {
              const { x, y } = pos(i);
              const Icon = a.icon;
              return (
                <motion.div
                  key={a.href}
                  className="absolute bottom-1 right-1"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 0, y: 0, scale: 0.4 }}
                  animate={{ opacity: 1, x, y, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: 0, y: 0, scale: 0.4, transition: { duration: 0.18, delay: (n - 1 - i) * 0.02 } }}
                  transition={{ type: "spring", stiffness: 420, damping: 26, delay: i * 0.04 }}
                >
                  <Link href={a.href} className="group relative grid h-12 w-12 place-items-center rounded-full bg-[#fff] text-brand shadow-lg ring-1 ring-line transition hover:bg-brand hover:text-[#fff]">
                    <Icon className="text-[17px]" />
                    <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-navy px-2.5 py-1 text-xs font-medium text-[#fff] shadow">
                      {a.name}
                    </span>
                  </Link>
                </motion.div>
              );
            })}
        </AnimatePresence>
        <motion.button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close quick actions" : "Quick actions"}
          whileTap={{ scale: 0.92 }}
          className="relative grid h-14 w-14 place-items-center rounded-full bg-brand text-[#fff] shadow-[0_10px_30px_rgba(22,77,160,0.45)] transition-colors hover:bg-brand-dark"
        >
          <motion.span animate={{ rotate: open ? 135 : 0 }} transition={{ type: "spring", stiffness: 380, damping: 22 }}>
            <FaPlus className="text-xl" />
          </motion.span>
        </motion.button>
      </div>
    </>
  );
}
