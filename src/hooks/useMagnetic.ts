"use client";

import { useCallback, useRef, useState } from "react";
import { useReducedMotionSafe } from "./useReducedMotionSafe";

interface Offset {
  x: number;
  y: number;
}

/**
 * Provides subtle magnetic pull toward the cursor for interactive CTAs.
 */
export function useMagnetic(strength = 0.28) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const reducedMotion = useReducedMotionSafe();

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reducedMotion || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      setOffset({
        x: (e.clientX - centerX) * strength,
        y: (e.clientY - centerY) * strength,
      });
    },
    [reducedMotion, strength]
  );

  const onMouseLeave = useCallback(() => {
    setOffset({ x: 0, y: 0 });
  }, []);

  return {
    ref,
    offset,
    handlers: {
      onMouseMove,
      onMouseLeave,
    },
  };
}
