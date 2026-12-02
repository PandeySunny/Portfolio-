"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

export interface HeadlineWord {
  text: string;
  italic?: boolean;
}

interface WordRevealProps {
  words: HeadlineWord[];
  className?: string;
}

export function WordReveal({ words, className }: WordRevealProps) {
  const reducedMotion = useReducedMotionSafe();
  const fullText = words.map((w) => w.text).join(" ");

  if (reducedMotion) {
    return (
      <h1 className={cn("font-serif font-normal", className)}>
        {words.map((word, idx) => (
          <span key={idx} className="mr-[0.22em] inline-block">
            {word.italic ? (
              <em className="italic text-accent">{word.text}</em>
            ) : (
              word.text
            )}
          </span>
        ))}
      </h1>
    );
  }

  return (
    <h1
      aria-label={fullText}
      className={cn("font-serif font-normal", className)}
    >
      {words.map((word, idx) => (
        <span
          key={`${word.text}-${idx}`}
          className="mr-[0.22em] inline-block overflow-hidden align-bottom pb-[0.06em]"
        >
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.04 * idx,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={cn(
              "inline-block",
              word.italic && "italic text-accent"
            )}
          >
            {word.text}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
