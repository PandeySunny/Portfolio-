"use client";

import { SECTION_INDEX } from "@/data/content";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";

export function SideRail() {
  const sectionIds = SECTION_INDEX.map((s) => s.id);
  const { progress, activeId } = useScrollProgress(sectionIds);

  return (
    <aside
      aria-label="Section index"
      className="fixed top-1/2 left-4 z-30 hidden -translate-y-1/2 xl:flex"
    >
      <div className="flex items-stretch gap-2.5">
        {/* Hairline vertical scroll progress bar */}
        <div
          aria-hidden="true"
          className="relative w-[2px] overflow-hidden rounded-full bg-border"
        >
          <div
            style={{ transform: `scaleY(${progress})` }}
            className="h-full w-full origin-top bg-accent transition-transform duration-75"
          />
        </div>

        {/* 01-06 section numbers (hover reveals label cleanly as floating pill) */}
        <nav aria-label="Page sections" className="flex flex-col gap-3 py-1">
          {SECTION_INDEX.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-label={`${item.num} ${item.label}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "group relative flex items-center font-mono text-[11px] uppercase tracking-widest transition-colors duration-200",
                  isActive ? "font-semibold text-accent" : "text-muted hover:text-ink"
                )}
              >
                <span>{item.num}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-full ml-2.5 whitespace-nowrap rounded-md border border-border bg-surface px-2 py-0.5 text-[10px] text-ink opacity-0 shadow-card transition-opacity duration-150 group-hover:opacity-100 dark:shadow-none"
                >
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
