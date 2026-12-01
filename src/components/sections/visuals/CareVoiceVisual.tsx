"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PhoneCall, ShieldCheck, AudioLines, CalendarCheck } from "lucide-react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

const WAVE_BARS = [24, 48, 72, 38, 86, 60, 92, 46, 78, 52, 88, 34, 68, 42, 76, 30];

const CALL_STAGES = [
  {
    speaker: "AI Agent · bulbul:v3",
    text: "Namaste! Confirming your follow-up with Dr. Mehta tomorrow at 10:30 AM.",
    tool: "check_slot(clinic='city-care', date='tomorrow')",
  },
  {
    speaker: "Patient · saaras:v3 STT",
    text: "Can we shift it to 11:15 AM? Morning traffic is heavy.",
    tool: "reschedule_slot(slot='11:15', guardrails='verified')",
  },
  {
    speaker: "AI Agent · sarvam-105b",
    text: "Done — moved to 11:15 AM. SMS confirmation sent via clinic portal.",
    tool: "commit_booking(status='confirmed', diarization=true)",
  },
];

export function CareVoiceVisual() {
  const [stageIdx, setStageIdx] = useState(0);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStageIdx((prev) => (prev + 1) % CALL_STAGES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const stage = CALL_STAGES[stageIdx];

  return (
    <div className="flex h-full min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#05060A]/90 p-4">
      {/* Top call telemetry header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            {!reducedMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-accent opacity-75" />
            )}
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-accent" />
          </span>
          <span className="truncate font-mono text-[11px] font-medium text-text-primary">
            LIVE_CALL // 8 kHz WebSocket
          </span>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-violet-accent/40 bg-violet-accent/15 px-2.5 py-0.5 font-mono text-[10px] text-violet-accent">
          Twilio · Exotel
        </span>
      </div>

      {/* Animated audio waveform */}
      <div className="my-4 flex flex-col gap-2 rounded-lg border border-white/[0.06] bg-surface/70 p-3">
        <div className="flex items-center justify-between font-mono text-[10px] text-text-secondary">
          <span className="flex items-center gap-1.5">
            <AudioLines className="h-3.5 w-3.5 text-cyan-accent" />
            STT → LLM → TTS Pipeline
          </span>
          <span className="text-amber-accent">Diarization ON</span>
        </div>
        <div
          aria-hidden="true"
          className="flex h-12 items-center justify-between gap-1 px-1"
        >
          {WAVE_BARS.map((height, i) => (
            <motion.span
              key={i}
              animate={
                reducedMotion
                  ? { height: `${height * 0.55}%` }
                  : {
                      height: [
                        `${Math.max(20, height * 0.35)}%`,
                        `${height}%`,
                        `${Math.max(24, height * 0.45)}%`,
                      ],
                    }
              }
              transition={{
                duration: 0.9 + (i % 4) * 0.18,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
                delay: i * 0.05,
              }}
              className="w-1.5 rounded-full bg-gradient-signature opacity-90"
            />
          ))}
        </div>
      </div>

      {/* Mock live call transcript + deterministic tool guardrail */}
      <div className="min-w-0 space-y-2.5">
        <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-3">
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-cyan-accent">
            <span className="flex min-w-0 items-center gap-1.5 truncate">
              <PhoneCall className="h-3 w-3 shrink-0" />
              <span className="truncate">{stage.speaker}</span>
            </span>
            <span className="shrink-0">00:1{stageIdx + 2}</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-text-primary">
            &ldquo;{stage.text}&rdquo;
          </p>
        </div>

        <div className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-violet-accent/25 bg-violet-accent/[0.08] px-3 py-2 font-mono text-[10px] text-text-secondary">
          <span className="flex min-w-0 flex-1 items-center gap-1.5 text-violet-accent">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{stage.tool}</span>
          </span>
          <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-cyan-accent" />
        </div>
      </div>
    </div>
  );
}
