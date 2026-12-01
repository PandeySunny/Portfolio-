"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/content";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function Skills() {
  const [selectedGroup, setSelectedGroup] = useState<string>("all");
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const reducedMotion = useReducedMotionSafe();

  const relatedSet = useMemo(() => {
    if (!activeSkill) return new Set<string>();
    const set = new Set<string>([activeSkill]);
    SKILL_GROUPS.forEach((group) => {
      group.skills.forEach((s) => {
        if (s.name === activeSkill) {
          s.relatedTo.forEach((rel) => set.add(rel));
        }
        if (s.relatedTo.includes(activeSkill)) {
          set.add(s.name);
        }
      });
    });
    return set;
  }, [activeSkill]);

  const visibleGroups =
    selectedGroup === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedGroup);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-cyan-accent/10 blur-[140px]"
      />

      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-cyan-accent">
              04 // SKILL CONSTELLATION
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text-primary sm:text-5xl">
              Tools wired together for{" "}
              <span className="text-gradient-signature">end-to-end delivery.</span>
            </h2>
          </div>

          {/* Group Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === "all"}
              onClick={() => setSelectedGroup("all")}
              className={cn(
                "rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors",
                selectedGroup === "all"
                  ? "bg-gradient-signature font-semibold text-[#05060A]"
                  : "border border-white/10 bg-surface text-text-secondary hover:text-text-primary"
              )}
            >
              All Systems
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedGroup === group.id}
                onClick={() => setSelectedGroup(group.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors",
                  selectedGroup === group.id
                    ? "bg-gradient-signature font-semibold text-[#05060A]"
                    : "border border-white/10 bg-surface text-text-secondary hover:text-text-primary"
                )}
              >
                {group.name}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-4 font-mono text-xs text-text-secondary">
          Hover or tap any node to illuminate connected technologies across the stack.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleGroups.map((group, gIdx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: gIdx * 0.06 }}
              className="glass-panel rounded-2xl p-6"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-text-primary">
                    {group.name}
                  </h3>
                  <p className="mt-1 text-xs text-text-secondary">
                    {group.description}
                  </p>
                </div>
                <span
                  className={cn(
                    "h-2.5 w-2.5 rounded-full",
                    group.accent === "violet" &&
                      "bg-violet-accent shadow-[0_0_10px_#7C5CFF]",
                    group.accent === "cyan" &&
                      "bg-cyan-accent shadow-[0_0_10px_#22D3EE]",
                    group.accent === "amber" &&
                      "bg-amber-accent shadow-[0_0_10px_#FFB547]"
                  )}
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => {
                  const isSelected = activeSkill === skill.name;
                  const isConnected = relatedSet.has(skill.name);
                  const isDimmed = activeSkill !== null && !isConnected;

                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onMouseEnter={() => setActiveSkill(skill.name)}
                      onMouseLeave={() => setActiveSkill(null)}
                      onFocus={() => setActiveSkill(skill.name)}
                      onBlur={() => setActiveSkill(null)}
                      onClick={() =>
                        setActiveSkill((prev) =>
                          prev === skill.name ? null : skill.name
                        )
                      }
                      className={cn(
                        "relative rounded-xl border px-3.5 py-2 font-mono text-xs transition-all duration-200",
                        isSelected
                          ? "border-cyan-accent bg-cyan-accent/15 text-text-primary shadow-[0_0_20px_rgba(34,211,238,0.35)] scale-[1.04]"
                          : isConnected
                          ? "border-violet-accent/70 bg-violet-accent/15 text-text-primary shadow-[0_0_14px_rgba(124,92,255,0.28)]"
                          : "border-white/10 bg-[#05060A]/80 text-text-secondary hover:border-white/25 hover:text-text-primary",
                        isDimmed && "opacity-40"
                      )}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
