"use client";

import { motion } from "framer-motion";
import { PROOF_METRICS } from "@/data/content";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function ProofStrip() {
  const reducedMotion = useReducedMotionSafe();

  return (
    <section
      aria-label="Key proof points"
      className="relative z-10 border-y border-white/[0.08] bg-surface/60 backdrop-blur-md"
    >
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {PROOF_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group relative flex flex-col justify-between rounded-xl border border-white/[0.06] bg-[#05060A]/60 p-4 transition-colors hover:border-white/15"
            >
              <div className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {metric.value !== undefined ? (
                  <span
                    className={cn(
                      metric.accent === "violet" && "text-violet-accent",
                      metric.accent === "cyan" && "text-cyan-accent",
                      metric.accent === "amber" && "text-amber-accent"
                    )}
                  >
                    <AnimatedCounter
                      value={metric.value}
                      rangeEnd={metric.rangeEnd}
                      decimals={metric.decimals}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                    />
                  </span>
                ) : (
                  <span className="text-gradient-signature">
                    {metric.badgeText}
                  </span>
                )}
              </div>

              <div className="mt-2">
                <p className="text-sm font-medium leading-snug text-text-primary">
                  {metric.label}
                </p>
                <p className="mt-1 font-mono text-[11px] leading-relaxed text-text-secondary">
                  {metric.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
