"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";

// Pale-blue page banner used by inner pages (Figma "Page banner" option A):
// breadcrumb, heading, intro, a faded Gymkhana crest and a five-colour council stripe.
const STRIPE = ["bg-snt", "bg-acad", "bg-sports", "bg-cult", "bg-alumni"];

export default function PageBanner({ crumbs = [], title, intro, children }) {
  const reduce = useReducedMotion();
  const rise = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section className="relative overflow-hidden border-b border-line bg-pale">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-1/2 hidden h-64 w-64 -translate-y-1/2 md:block"
        initial={reduce ? false : { opacity: 0, scale: 0.9, rotate: -8 }}
        animate={{ opacity: 0.12, scale: 1, rotate: 0 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      >
        <Image src="/main_logo.png" alt="" fill sizes="256px" className="object-contain" />
      </motion.div>

      <div className="container-site relative py-12 md:py-14">
        <motion.nav {...rise(0)} aria-label="Breadcrumb" className="text-xs tracking-wide text-muted">
          <ol className="flex flex-wrap items-center gap-2 uppercase">
            <li>
              <Link href="/" className="transition-colors hover:text-brand">Home</Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-brand">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="font-semibold text-ink">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </motion.nav>
        <motion.h1
          {...rise(0.06)}
          className="mt-4 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl md:text-[3.55rem] md:leading-[4.1rem]"
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p {...rise(0.12)} className="mt-4 max-w-3xl text-lg leading-[1.9rem] text-muted md:text-[1.2rem]">
            {intro}
          </motion.p>
        )}
        {children && <motion.div {...rise(0.18)} className="mt-6">{children}</motion.div>}
      </div>

      {/* Council stripe: grows in from the left on load */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-1.5">
        {STRIPE.map((c, i) => (
          <motion.span
            key={c}
            className={`${c} h-full flex-1 origin-left`}
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease: "easeOut" }}
          />
        ))}
      </div>
    </section>
  );
}
