"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { VOICE_CONSOLE_STAGES } from "@/data/content";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

const WAVE_HEIGHTS = [0.35, 0.72, 0.52, 0.92, 0.64, 0.85, 0.44, 0.96, 0.58, 0.78, 0.42, 0.88, 0.6, 0.74, 0.46, 0.68];

export function VoiceAgentConsole() {
  const [stageIndex, setStageIndex] = useState(0);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % VOICE_CONSOLE_STAGES.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const stage = VOICE_CONSOLE_STAGES[stageIndex];

  return (
    <div
      aria-label="CareVoice 360 system console simulation"
      className="min-w-0 overflow-hidden rounded-panel border border-border bg-surface p-5 shadow-card transition-colors duration-200 dark:shadow-none sm:p-6"
    >
      {/* Top status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-success"
          />
          <span className="font-mono text-xs uppercase tracking-wider text-ink">
            System Console · 8 kHz
          </span>
        </div>
        <span className="rounded-md border border-border bg-bg px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted">
          Illustrative UI
        </span>
      </div>

      {/* Supported language pills */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          Active language
        </span>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Call language stage">
          {VOICE_CONSOLE_STAGES.map((item, idx) => {
            const active = idx === stageIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStageIndex(idx)}
                className={cn(
                  "rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors duration-200",
                  active
                    ? "border-accent bg-accent-soft font-medium text-accent"
                    : "border-border bg-bg text-muted hover:text-ink"
                )}
              >
                {item.language}
              </button>
            );
          })}
        </div>
      </div>

      {/* Waveform visualizer (GPU transform: scaleY only; static when reduced-motion) */}
      <div className="mt-4 rounded-card border border-border bg-bg p-3.5">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
          <span>STT → LLM → TTS</span>
          <span>Pipecat · Sarvam AI</span>
        </div>
        <div
          aria-hidden="true"
          className="flex h-10 items-center justify-between gap-1"
        >
          {WAVE_HEIGHTS.map((scale, idx) => (
            <motion.span
              key={idx}
              initial={{ scaleY: scale * 0.6 }}
              animate={
                reducedMotion
                  ? { scaleY: scale * 0.65 }
                  : {
                      scaleY: [scale * 0.35, scale, scale * 0.45],
                    }
              }
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.95 + (idx % 4) * 0.16,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                      delay: idx * 0.04,
                    }
              }
              className="h-full w-1 origin-center rounded-full bg-accent"
            />
          ))}
        </div>
      </div>

      {/* Transcript line */}
      <div className="mt-4 rounded-card border border-border bg-bg p-4">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
          <span>{stage.speaker}</span>
          <span>{stage.language}</span>
        </div>
        <motion.p
          key={stage.id}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.3, ease: "easeOut" }}
          className="mt-2 min-h-[3.75rem] text-sm leading-relaxed text-ink"
        >
          &ldquo;{stage.transcript}&rdquo;
        </motion.p>
      </div>

      {/* Deterministic Intent -> Tool Call -> Response trace */}
      <dl className="mt-4 min-w-0 space-y-2 rounded-card border border-border bg-bg p-3.5 font-mono text-xs">
        <div className="flex min-w-0 items-baseline justify-between gap-3">
          <dt className="shrink-0 text-[11px] uppercase tracking-wider text-muted">
            Intent
          </dt>
          <dd className="min-w-0 truncate text-ink">{stage.intent}</dd>
        </div>
        <div className="flex min-w-0 items-baseline justify-between gap-3">
          <dt className="shrink-0 text-[11px] uppercase tracking-wider text-muted">
            Tool call
          </dt>
          <dd className="min-w-0 truncate text-accent">{stage.toolCall}</dd>
        </div>
        <div className="flex min-w-0 items-baseline justify-between gap-3 border-t border-border pt-2">
          <dt className="shrink-0 text-[11px] uppercase tracking-wider text-muted">
            Response
          </dt>
          <dd className="min-w-0 truncate text-ink">{stage.responseStatus}</dd>
        </div>
      </dl>
    </div>
  );
}
