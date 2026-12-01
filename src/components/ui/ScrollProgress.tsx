"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotionSafe();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[3px] bg-white/[0.04]"
    >
      <motion.div
        style={{ scaleX: reducedMotion ? scrollYProgress : scaleX }}
        className="h-full origin-left bg-gradient-signature shadow-[0_0_12px_rgba(34,211,238,0.65)]"
      />
    </div>
  );
}
