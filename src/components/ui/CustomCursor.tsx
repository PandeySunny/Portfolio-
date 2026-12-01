"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function CustomCursor() {
  const reducedMotion = useReducedMotionSafe();
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (reducedMotion) return;
    const isFinePointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    ).matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        setVisible(false);
        return;
      }
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, [data-cursor="interactive"]'
      );
      setHovered(Boolean(interactive));
    };

    const onTouch = () => setVisible(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchstart", onTouch);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [mouseX, mouseY, reducedMotion]);

  if (!enabled || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {/* Trailing ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hovered ? 44 : 28,
          height: hovered ? 44 : 28,
          opacity: visible ? 1 : 0,
          borderColor: hovered
            ? "rgba(34, 211, 238, 0.8)"
            : "rgba(124, 92, 255, 0.55)",
          backgroundColor: hovered
            ? "rgba(124, 92, 255, 0.12)"
            : "rgba(124, 92, 255, 0)",
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
        className="fixed top-0 left-0 rounded-full border backdrop-blur-[1px]"
      />
      {/* Core dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hovered ? 0.65 : 1,
          opacity: visible ? 1 : 0,
        }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-cyan-accent shadow-[0_0_10px_#22D3EE]"
      />
    </div>
  );
}
