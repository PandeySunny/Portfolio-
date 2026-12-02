"use client";

import { PROOF_METRICS } from "@/data/content";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function ProofRow() {
  return (
    <section
      id="proof"
      aria-label="Key track record at a glance"
      className="border-y border-border bg-surface transition-colors duration-200"
    >
      <div className="mx-auto max-w-container px-6">
        <div className="border-b border-border py-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            At a glance · Experience &amp; track record
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {PROOF_METRICS.map((metric, idx) => (
            <Reveal
              key={metric.id}
              delay={idx * 0.05}
              className="py-5 sm:odd:pr-6 sm:even:pl-6 lg:px-6 lg:py-8 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="font-serif text-[2.25rem] leading-none tracking-tight text-ink sm:text-[2.75rem]">
                <AnimatedCounter
                  value={metric.value}
                  rangeEnd={metric.rangeEnd}
                  decimals={metric.decimals}
                />
              </div>
              <p className="mt-2.5 text-sm font-semibold leading-snug text-ink">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {metric.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
