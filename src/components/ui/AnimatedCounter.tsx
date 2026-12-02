"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface AnimatedCounterProps {
  value: number;
  rangeEnd?: number;
  decimals?: number;
}

export function AnimatedCounter({
  value,
  rangeEnd,
  decimals = 0,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reducedMotion = useReducedMotionSafe();

  const [display, setDisplay] = useState(() => (reducedMotion ? value : 0));
  const [displayEnd, setDisplayEnd] = useState(() =>
    reducedMotion ? (rangeEnd ?? 0) : 0
  );

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setDisplay(value);
      if (rangeEnd !== undefined) setDisplayEnd(rangeEnd);
      return;
    }

    const duration = 650;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setDisplay(value * eased);
      if (rangeEnd !== undefined) {
        setDisplayEnd(rangeEnd * eased);
      }

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
        if (rangeEnd !== undefined) setDisplayEnd(rangeEnd);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, rangeEnd, reducedMotion, value]);

  const startFormatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();
  const endFormatted =
    rangeEnd !== undefined
      ? decimals > 0
        ? displayEnd.toFixed(decimals)
        : Math.round(displayEnd).toString()
      : null;

  return (
    <span ref={ref} className="tabular-nums">
      {startFormatted}
      {endFormatted !== null ? `–${endFormatted}` : ""}
    </span>
  );
}
