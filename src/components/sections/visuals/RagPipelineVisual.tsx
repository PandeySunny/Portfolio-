"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FileText, Scissors, Database, MessageSquareQuote, ArrowRight } from "lucide-react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

const STAGES = [
  { label: "Documents", sub: "PDF · DOCX · CSV", icon: FileText },
  { label: "Chunks", sub: "Sliding window", icon: Scissors },
  { label: "Vectors", sub: "ChromaDB", icon: Database },
  { label: "Cited Answer", sub: "Groq · OpenAI · Claude", icon: MessageSquareQuote },
];

export function RagPipelineVisual() {
  const [activeStep, setActiveStep] = useState(0);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STAGES.length);
    }, 1500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="flex h-full min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#05060A]/90 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <span className="font-mono text-[11px] font-medium text-text-primary">
          RETRIEVAL_FLOW // Multi-Tenant
        </span>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-cyan-accent/35 bg-cyan-accent/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-accent">
          Auto-Purge Active
        </span>
      </div>

      {/* Animated Retrieval Flow Nodes */}
      <div className="my-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-2">
        {STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const isActive = idx === activeStep;
          return (
            <motion.div
              key={stage.label}
              animate={
                reducedMotion
                  ? undefined
                  : {
                      borderColor: isActive
                        ? "rgba(34, 211, 238, 0.7)"
                        : "rgba(255, 255, 255, 0.08)",
                      backgroundColor: isActive
                        ? "rgba(124, 92, 255, 0.14)"
                        : "rgba(13, 15, 24, 0.75)",
                    }
              }
              transition={{ duration: 0.3 }}
              className="relative flex min-w-0 flex-col justify-between rounded-lg border p-2.5"
            >
              <div className="flex items-center justify-between">
                <Icon
                  className={
                    isActive
                      ? "h-4 w-4 shrink-0 text-cyan-accent"
                      : "h-4 w-4 shrink-0 text-text-secondary"
                  }
                />
                {idx < STAGES.length - 1 && (
                  <ArrowRight className="hidden h-3 w-3 shrink-0 text-white/25 sm:block" />
                )}
              </div>
              <div className="mt-2.5 min-w-0">
                <p className="font-display text-xs font-semibold text-text-primary">
                  {stage.label}
                </p>
                <p className="mt-0.5 break-words font-mono text-[10px] text-text-secondary">
                  {stage.sub}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Citation & Similarity readout */}
      <div className="space-y-2 rounded-lg border border-white/[0.08] bg-surface/80 p-3">
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="text-text-secondary">TOP_MATCH // policy_handbook.pdf</span>
          <span className="text-amber-accent">similarity: 0.91</span>
        </div>
        <p className="text-xs leading-relaxed text-text-secondary">
          Grounded context retrieved from chunk <span className="text-cyan-accent">#14</span>{" "}
          with session-isolated memory and verifiable source citation.
        </p>
      </div>
    </div>
  );
}
