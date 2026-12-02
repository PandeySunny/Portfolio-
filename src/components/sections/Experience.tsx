"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EXPERIENCES } from "@/data/content";
import { Reveal } from "@/components/motion/Reveal";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function Experience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionSafe();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="border-t border-border bg-surface py-10 transition-colors duration-200 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-container px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
            04 / EXPERIENCE
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-[1.1] tracking-tight text-ink sm:text-5xl">
            From executive BI reporting to{" "}
            <em className="italic text-accent">production</em> AI systems.
          </h2>
        </Reveal>

        <div ref={containerRef} className="relative mt-8 pl-7 sm:mt-12 sm:pl-10">
          {/* Static hairline track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-[1px] bg-border sm:left-3"
          />

          {/* Scroll-drawn hairline spine (GPU scaleY; static under reduced-motion) */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reducedMotion ? 1 : lineScaleY }}
            className="absolute top-2 bottom-2 left-2 w-[2px] origin-top bg-accent sm:left-3"
          />

          <div className="space-y-7 sm:space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.05} className="relative">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[23px] h-2.5 w-2.5 rounded-full border-2 border-accent bg-surface sm:-left-[31px]"
                />

                <article className="border-b border-border pb-6 last:border-b-0 last:pb-0 sm:pb-8">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <h3 className="font-serif text-2xl text-ink sm:text-3xl">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-muted">
                        {exp.company} · {exp.location}
                      </p>
                    </div>

                    <div className="flex flex-col items-start sm:items-end">
                      <span className="font-mono text-xs uppercase tracking-wider text-ink">
                        {exp.period}
                      </span>
                      {exp.periodNote && (
                        <span className="mt-0.5 font-mono text-[11px] text-muted">
                          {exp.periodNote}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="mt-4 max-w-[70ch] space-y-2">
                    {exp.impacts.map((impact, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm leading-[1.6] text-muted sm:text-base"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                        />
                        <span>{impact}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-bg px-2.5 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
