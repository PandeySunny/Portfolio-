"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const MOCK_CALLS = [
  {
    id: "call-104",
    patient: "Ananya R.",
    language: "Hindi",
    duration: "01:18",
    outcome: "Rescheduled · 11:15 AM",
    score: "96%",
    transcript:
      "Agent confirmed slot availability via check_slot() and updated Dr. Mehta's morning schedule with WhatsApp confirmation.",
  },
  {
    id: "call-103",
    patient: "Karthik N.",
    language: "Kannada",
    duration: "00:54",
    outcome: "Confirmed · 10:30 AM",
    score: "94%",
    transcript:
      "Patient confirmed follow-up visit in Kannada. Diarization logged 2 turns; clinical safety guardrails passed.",
  },
  {
    id: "call-102",
    patient: "Sneha P.",
    language: "Marathi",
    duration: "01:32",
    outcome: "Escalated to desk",
    score: "92%",
    transcript:
      "Caller requested billing clarification outside appointment scope; deterministic guardrail handed off to front desk.",
  },
];

export function CareVoiceMockUI() {
  const [selectedId, setSelectedId] = useState(MOCK_CALLS[0].id);
  const selected =
    MOCK_CALLS.find((c) => c.id === selectedId) ?? MOCK_CALLS[0];

  return (
    <div
      aria-label="CareVoice 360 post-call portal preview"
      className="rounded-card border border-border bg-surface p-4 shadow-card dark:shadow-none sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink">
            Hospital Portal · Batch Call Telemetry
          </span>
        </div>
        <span className="rounded-md border border-border bg-bg px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted">
          Illustrative UI
        </span>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-12">
        {/* Call list */}
        <div className="space-y-2 md:col-span-5" role="listbox" aria-label="Sample calls">
          {MOCK_CALLS.map((call) => {
            const active = call.id === selected.id;
            return (
              <button
                key={call.id}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => setSelectedId(call.id)}
                className={cn(
                  "flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left transition-colors",
                  active
                    ? "border-accent bg-accent-soft"
                    : "border-border bg-bg hover:border-ink/25"
                )}
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-ink">
                    {call.patient} · {call.language}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-muted">
                    {call.outcome}
                  </p>
                </div>
                <span className="ml-2 shrink-0 font-mono text-xs font-medium text-accent">
                  {call.score}
                </span>
              </button>
            );
          })}
        </div>

        {/* Transcript & clinical eval score */}
        <div className="flex flex-col justify-between rounded-lg border border-border bg-bg p-4 md:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
              <span>Transcript &amp; Diarization</span>
              <span>Duration {selected.duration}</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-ink">
              {selected.transcript}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-[11px]">
            <span className="text-muted">
              Clinical eval score:{" "}
              <strong className="text-ink">{selected.score}</strong>
            </span>
            <span className="text-muted">
              Illustrative telemetry · 23 screenshots in GitHub repo
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
