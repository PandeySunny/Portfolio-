"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, Download, Sparkles } from "lucide-react";
import { HERO_CONTENT, SITE_CONFIG } from "@/data/content";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

const NeuralField = dynamic(() => import("@/components/three/NeuralField"), {
  ssr: false,
  loading: () => null,
});

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [resumeToast, setResumeToast] = useState(false);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_CONTENT.rotatingRoles.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  const handleResumeClick = (e: React.MouseEvent<HTMLElement>) => {
    if (HERO_CONTENT.secondaryCta.isTodo) {
      e.preventDefault();
      setResumeToast(true);
      window.setTimeout(() => setResumeToast(false), 3200);
    }
  };

  const handleWorkClick = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    const el = document.getElementById("projects");
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
    >
      {/* Drifting ambient gradient mesh blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-pulse-slow absolute -top-32 left-[-8%] h-[480px] w-[480px] rounded-full bg-violet-accent/20 blur-[140px]" />
        <div className="animate-pulse-slow absolute right-[-8%] bottom-0 h-[440px] w-[440px] rounded-full bg-cyan-accent/15 blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(124,92,255,0.08),transparent_65%)]" />
      </div>

      {/* Interactive 3D neural/particle field */}
      <NeuralField />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Primary Hero Copy */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-surface/80 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-cyan-accent shadow-[0_0_8px_#22D3EE]" />
              <span className="font-mono text-xs tracking-wide text-text-secondary">
                {HERO_CONTENT.eyebrow}
              </span>
            </motion.div>

            <SplitTextReveal
              text={HERO_CONTENT.headline}
              highlightWords={["talks", "thinks", "automates"]}
              delay={0.22}
              className="text-4xl font-bold leading-[1.03] tracking-[-0.035em] text-text-primary sm:text-6xl lg:text-[4.35rem]"
            />

            {/* Rotating role strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs sm:text-sm"
            >
              <span className="text-text-secondary">{"//"}</span>
              <span className="text-text-secondary">Role focus:</span>
              <div className="relative h-6 min-w-[210px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={HERO_CONTENT.rotatingRoles[roleIndex]}
                    initial={{ y: reducedMotion ? 0 : 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: reducedMotion ? 0 : -16, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 font-semibold text-cyan-accent"
                  >
                    {HERO_CONTENT.rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.65 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              {HERO_CONTENT.subtext}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.78 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href={HERO_CONTENT.primaryCta.href}
                onClick={handleWorkClick}
                variant="primary"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href={
                  HERO_CONTENT.secondaryCta.isTodo
                    ? "#todo-resume"
                    : HERO_CONTENT.secondaryCta.href
                }
                onClick={handleResumeClick}
                variant="ghost"
              >
                <Download className="h-4 w-4 text-cyan-accent" />
                <span>{HERO_CONTENT.secondaryCta.label}</span>
              </MagneticButton>
            </motion.div>

            {/* Positioning quote */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.92 }}
              className="mt-8 border-l-2 border-violet-accent/60 pl-4 text-sm text-text-secondary/90"
            >
              &ldquo;{SITE_CONFIG.positioning}&rdquo;
            </motion.p>
          </div>

          {/* Floating glass stack chips */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.7 }}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-1"
            >
              {HERO_CONTENT.floatingChips.map((chip, idx) => (
                <motion.div
                  key={chip.label}
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          y: [0, idx % 2 === 0 ? -5 : 5, 0],
                        }
                  }
                  transition={{
                    duration: 4 + idx * 0.45,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="glass-chip flex items-center justify-between rounded-xl px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-colors hover:border-cyan-accent/45"
                >
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="h-3.5 w-3.5 text-violet-accent" />
                    <span className="font-display text-sm font-semibold text-text-primary">
                      {chip.label}
                    </span>
                  </div>
                  <span className="hidden font-mono text-[11px] text-text-secondary sm:inline">
                    {chip.detail}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Resume placeholder toast */}
      <AnimatePresence>
        {resumeToast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="glass-panel fixed right-6 bottom-6 z-50 rounded-xl border border-amber-accent/40 px-4 py-3 text-xs text-text-primary shadow-xl"
          >
            <span className="font-mono text-amber-accent">TODO:</span> Place{" "}
            <code className="text-cyan-accent">Sunny_Pandey_Resume.pdf</code> in{" "}
            <code className="text-cyan-accent">/public</code> to enable direct download.
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
