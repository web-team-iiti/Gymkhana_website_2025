"use client";

// The site's animations are part of the design, so they always play.
// Windows turns on "prefers-reduced-motion" whenever Settings >
// Accessibility > Visual effects > "Animation effects" is off, which used
// to switch off the club spotlight, sliders and marquees on many PCs.
// Every component imports this instead of motion's useReducedMotion, so
// the behaviour can be changed in one place later if needed.
export function useReducedMotion() {
  return false;
}

export default useReducedMotion;
