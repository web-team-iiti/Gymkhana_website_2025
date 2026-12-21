"use client";
import { motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";

// Fades and lifts its children in once when they scroll into view.
// Used across the redesigned inner pages for smooth section entrances.
export default function Reveal({ as = "div", delay = 0, y = 18, className, children, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;
  if (reduce) {
    const Plain = as;
    return <Plain className={className} {...rest}>{children}</Plain>;
  }
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
