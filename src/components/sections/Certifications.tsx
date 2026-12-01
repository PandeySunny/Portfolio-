"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { CERTIFICATIONS } from "@/data/content";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function Certifications() {
  const reducedMotion = useReducedMotionSafe();

  return (
    <section
      aria-label="Certifications"
      className="relative border-y border-white/[0.06] bg-surface/40 py-16"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-cyan-accent">
              05 // VERIFIED CREDENTIALS
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-text-primary sm:text-3xl">
              Certifications
            </h2>
          </div>
          <span className="font-mono text-xs text-text-secondary">
            Cloud · Analytics · Python
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-panel flex items-start gap-4 rounded-2xl p-5 transition-colors hover:border-white/20"
            >
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border",
                  cert.accent === "cyan" &&
                    "border-cyan-accent/35 bg-cyan-accent/10 text-cyan-accent",
                  cert.accent === "amber" &&
                    "border-amber-accent/35 bg-amber-accent/10 text-amber-accent",
                  cert.accent === "violet" &&
                    "border-violet-accent/35 bg-violet-accent/10 text-violet-accent"
                )}
              >
                <Award className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                  {cert.issuer}
                </span>
                <h3 className="mt-1 font-display text-sm font-semibold leading-snug text-text-primary">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                  {cert.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
