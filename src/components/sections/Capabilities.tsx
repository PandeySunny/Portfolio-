"use client";

import { useState } from "react";
import { CAPABILITY_COLUMNS, CERTIFICATIONS } from "@/data/content";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function Capabilities() {
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string;
    usage: string;
  } | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<{
    name: string;
    usage: string;
  } | null>(null);

  const activeSkill = hoveredSkill ?? selectedSkill;

  return (
    <section
      id="capabilities"
      className="border-t border-border py-10 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-container px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
            05 / CAPABILITY MATRIX
          </p>
          <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-serif text-3xl leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Tools organized by{" "}
              <em className="italic text-accent">what they ship.</em>
            </h2>
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Hover or focus any skill for context
            </p>
          </div>
        </Reveal>

        {/* Live one-line usage readout */}
        <div
          aria-live="polite"
          className="mt-6 flex min-h-[2.75rem] items-center rounded-lg border border-border bg-surface px-4 py-2 text-sm shadow-card dark:shadow-none"
        >
          {activeSkill ? (
            <p className="text-ink">
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                {activeSkill.name}
              </span>
              <span className="mx-2 text-muted">—</span>
              <span className="text-muted">{activeSkill.usage}</span>
            </p>
          ) : (
            <p className="font-mono text-xs text-muted">
              Select or hover any capability below to inspect how it is applied in production.
            </p>
          )}
        </div>

        {/* Four-column capability matrix */}
        <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {CAPABILITY_COLUMNS.map((col, idx) => (
            <Reveal
              key={col.id}
              delay={idx * 0.04}
              className="rounded-card border border-border bg-surface p-4 shadow-card dark:shadow-none sm:p-5"
            >
              <h3 className="border-b border-border pb-2.5 font-mono text-xs uppercase tracking-widest text-ink">
                {col.label}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                {col.skills.map((skill) => {
                  const isSelected = activeSkill?.name === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      onFocus={() => setSelectedSkill(skill)}
                      onClick={() => setSelectedSkill(skill)}
                      className={cn(
                        "rounded-md border px-2.5 py-1 text-left font-mono text-xs transition-colors duration-150",
                        isSelected
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-border bg-bg text-ink hover:border-accent/50"
                      )}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Compact one-line Certifications strip */}
        <Reveal delay={0.1} className="mt-10 border-t border-border pt-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              Certifications
            </span>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.id} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                  />
                  <span className="font-medium">{cert.title}</span>
                  <span className="font-mono text-xs text-muted">
                    ({cert.issuer})
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
