"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

interface SplitTextRevealProps {
  text: string;
  highlightWords?: string[];
  className?: string;
  delay?: number;
}

export function SplitTextReveal({
  text,
  highlightWords = [],
  className,
  delay = 0.2,
}: SplitTextRevealProps) {
  const reducedMotion = useReducedMotionSafe();
  const words = text.split(" ");

  if (reducedMotion) {
    return (
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className={className}
      >
        {text}
      </motion.h1>
    );
  }

  let charIndex = 0;

  return (
    <h1 className={cn("font-display", className)} aria-label={text}>
      {words.map((word, wIdx) => {
        const cleanWord = word.replace(/[.,!?]/g, "");
        const isHighlighted = highlightWords.includes(cleanWord);

        return (
          <span
            key={`${word}-${wIdx}`}
            className="mr-[0.26em] inline-block whitespace-nowrap"
          >
            {word.split("").map((char, cIdx) => {
              const currentIdx = charIndex++;
              return (
                <span key={`${char}-${cIdx}`} className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    aria-hidden="true"
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: delay + currentIdx * 0.018,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={cn(
                      "inline-block",
                      isHighlighted && "text-gradient-signature"
                    )}
                  >
                    {char}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}
