"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { HERO_CONTENT } from "@/data/content";
import { WordReveal } from "@/components/motion/WordReveal";
import { VoiceAgentConsole } from "@/components/sections/VoiceAgentConsole";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function Hero() {
  const reducedMotion = useReducedMotionSafe();
  const [resumeNote, setResumeNote] = useState(false);

  const handleResumeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (HERO_CONTENT.secondaryCta.isTodo) {
      e.preventDefault();
      setResumeNote(true);
      window.setTimeout(() => setResumeNote(false), 3600);
    }
  };

  return (
    <section
      id="hero"
      className="py-10 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-container px-6">
        <div className="grid min-w-0 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Editorial positioning */}
          <div className="min-w-0 lg:col-span-7">
            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.4, ease: "easeOut" }}
              className="font-mono text-xs uppercase tracking-[0.14em] text-muted"
            >
              {HERO_CONTENT.eyebrow}
            </motion.p>

            <WordReveal
              words={HERO_CONTENT.headlineWords}
              className="mt-5 text-[2.65rem] leading-[1.04] tracking-[-0.025em] text-ink sm:text-[3.5rem] lg:text-[4.25rem]"
            />

            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.45,
                delay: reducedMotion ? 0 : 0.25,
                ease: "easeOut",
              }}
              className="mt-6 max-w-[65ch] text-base leading-[1.6] text-muted sm:text-lg"
            >
              {HERO_CONTENT.subtext}
            </motion.p>

            {/* Primary CTA + Text Link */}
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.45,
                delay: reducedMotion ? 0 : 0.35,
                ease: "easeOut",
              }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <Link
                href={HERO_CONTENT.primaryCta.href}
                className="group inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover dark:text-[#0B0D12]"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <a
                href={HERO_CONTENT.secondaryCta.href}
                download={
                  !HERO_CONTENT.secondaryCta.isTodo
                    ? "Sunny_Pandey_Resume.pdf"
                    : undefined
                }
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2 border-b border-border pb-0.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>{HERO_CONTENT.secondaryCta.label}</span>
              </a>
            </motion.div>

            {resumeNote && (
              <p
                role="status"
                className="mt-4 inline-block rounded-lg border border-border bg-surface px-3.5 py-2 font-mono text-xs text-muted"
              >
                TODO: Place Sunny_Pandey_Resume.pdf in /public and update data/content.ts.
              </p>
            )}
          </div>

          {/* Right column: Live system console */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.5,
              delay: reducedMotion ? 0 : 0.2,
              ease: "easeOut",
            }}
            className="min-w-0 lg:col-span-5"
          >
            <VoiceAgentConsole />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
