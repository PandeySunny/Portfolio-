"use client";

import { useReducedMotionSafe } from "./useReducedMotionSafe";

interface RevealOptions {
  delay?: number;
  duration?: number;
  y?: number;
}

/**
 * Returns accessible Framer Motion reveal props (fade + 12px slide, once per element).
 * Falls back to immediate static opacity under prefers-reduced-motion.
 */
export function useReveal(options: RevealOptions = {}) {
  const { delay = 0, duration = 0.5, y = 12 } = options;
  const reducedMotion = useReducedMotionSafe();

  if (reducedMotion) {
    return {
      initial: { opacity: 1, y: 0 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0 },
    };
  }

  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  };
}
