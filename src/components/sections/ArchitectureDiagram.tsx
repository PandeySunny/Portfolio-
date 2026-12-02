"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

interface PipelineStep {
  id: string;
  label: string;
  detail: string;
}

interface ArchitectureDiagramProps {
  title: string;
  steps: PipelineStep[];
  compact?: boolean;
}

export function ArchitectureDiagram({
  title,
  steps,
  compact = false,
}: ArchitectureDiagramProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.2 });
  const reducedMotion = useReducedMotionSafe();

  return (
    <div
      ref={containerRef}
      aria-label={`${title} architecture flow diagram`}
      className="rounded-card border border-border bg-bg p-3.5 sm:p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          {title}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
          {steps.length}-stage flow
        </span>
      </div>

      {/* Desktop / Tablet: 3-col in compact home view or 4-col on wide case study */}
      <div
        className={cn(
          "hidden gap-y-3 md:grid",
          compact && steps.length > 4 ? "md:grid-cols-3" : "md:grid-cols-4"
        )}
      >
        {steps.map((step, idx) => {
          const cols = compact && steps.length > 4 ? 3 : 4;
          const isLastInRow =
            (idx + 1) % cols === 0 || idx === steps.length - 1;

          return (
            <div key={step.id} className="flex min-w-0 items-center">
              <motion.div
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  duration: reducedMotion ? 0 : 0.35,
                  delay: reducedMotion ? 0 : idx * 0.05,
                  ease: "easeOut",
                }}
                className={cn(
                  "min-w-0 flex-1 rounded-lg border border-border bg-surface",
                  compact ? "p-2.5" : "p-3"
                )}
              >
                <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                  0{idx + 1}
                </span>
                <p className="mt-0.5 text-xs font-medium leading-snug text-ink">
                  {step.label}
                </p>
                <p className="mt-0.5 font-mono text-[10px] leading-snug text-muted">
                  {step.detail}
                </p>
              </motion.div>

              {!isLastInRow && (
                <svg
                  width="24"
                  height="16"
                  viewBox="0 0 24 16"
                  fill="none"
                  aria-hidden="true"
                  className="mx-1 shrink-0"
                >
                  <line
                    x1="2"
                    y1="8"
                    x2="18"
                    y2="8"
                    stroke="var(--border)"
                    strokeWidth="1.5"
                  />
                  <motion.line
                    x1="2"
                    y1="8"
                    x2="18"
                    y2="8"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    initial={{ strokeDashoffset: 0 }}
                    animate={
                      reducedMotion || !inView
                        ? { strokeDashoffset: 0 }
                        : { strokeDashoffset: -16 }
                    }
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { duration: 1.2, repeat: Infinity, ease: "linear" }
                    }
                  />
                  <path
                    d="M16 4L21 8L16 12"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile (390px): Compact 2-column flow keeping mobile page concise */}
      <div className="grid grid-cols-2 gap-2 md:hidden">
        {steps.map((step, idx) => (
          <div
            key={step.id}
            className="min-w-0 rounded-lg border border-border bg-surface px-2.5 py-2"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                0{idx + 1}
              </span>
              {idx < steps.length - 1 && (
                <svg
                  width="12"
                  height="10"
                  viewBox="0 0 12 10"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.line
                    x1="1"
                    y1="5"
                    x2="9"
                    y2="5"
                    stroke="var(--accent)"
                    strokeWidth="1.25"
                    strokeDasharray="2.5 2.5"
                    animate={
                      reducedMotion || !inView
                        ? { strokeDashoffset: 0 }
                        : { strokeDashoffset: -10 }
                    }
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { duration: 1.1, repeat: Infinity, ease: "linear" }
                    }
                  />
                  <path
                    d="M7 2.5L10.5 5L7 7.5"
                    stroke="var(--accent)"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
            <p className="mt-0.5 text-xs font-medium leading-tight text-ink">
              {step.label}
            </p>
            <p className="mt-0.5 font-mono text-[10px] leading-tight text-muted">
              {step.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
