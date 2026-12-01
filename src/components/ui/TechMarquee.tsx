"use client";

import { TECH_MARQUEE } from "@/data/content";

export function TechMarquee() {
  const items = [...TECH_MARQUEE, ...TECH_MARQUEE];

  return (
    <div className="relative w-full overflow-hidden border-y border-white/[0.06] bg-surface/40 py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#05060A] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#05060A] to-transparent" />

      <div className="flex w-max animate-marquee items-center gap-6 hover:[animation-play-state:paused]">
        {items.map((tech, idx) => (
          <div
            key={`${tech}-${idx}`}
            className="flex items-center gap-6 whitespace-nowrap"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary transition-colors hover:text-cyan-accent">
              {tech}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-gradient-signature opacity-70"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
