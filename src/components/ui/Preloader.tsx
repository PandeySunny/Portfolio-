"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    const duration = reducedMotion ? 150 : 1450;
    const timer = window.setTimeout(() => setVisible(false), duration);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: reducedMotion ? 0 : -18,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05060A]"
        >
          <div className="relative flex flex-col items-center gap-5 px-6">
            <svg
              width="260"
              height="68"
              viewBox="0 0 260 68"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="overflow-visible"
            >
              <defs>
                <linearGradient id="preloaderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7C5CFF" />
                  <stop offset="100%" stopColor="#22D3EE" />
                </linearGradient>
              </defs>
              {/* Stylized geometric SP monogram draw-in */}
              <motion.path
                d="M36 16 H18 C11 16 11 28 18 28 H32 C39 28 39 42 32 42 H14"
                stroke="url(#preloaderGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: reducedMotion ? 1 : 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.75, ease: "easeInOut" }}
              />
              <motion.path
                d="M52 42 V16 H66 C73 16 73 29 66 29 H52"
                stroke="url(#preloaderGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: reducedMotion ? 1 : 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.12, ease: "easeInOut" }}
              />
              <motion.text
                x="92"
                y="34"
                fill="#F5F7FF"
                fontFamily="var(--font-space-grotesk), sans-serif"
                fontSize="20"
                fontWeight="700"
                letterSpacing="0.06em"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.25 }}
              >
                SUNNY PANDEY
              </motion.text>
              <motion.text
                x="92"
                y="50"
                fill="#9AA3B8"
                fontFamily="var(--font-jetbrains-mono), monospace"
                fontSize="10"
                letterSpacing="0.18em"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.45 }}
              >
                AI &amp; AUTOMATION
              </motion.text>
            </svg>

            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-signature"
                initial={{ scaleX: reducedMotion ? 1 : 0, transformOrigin: "left" }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
