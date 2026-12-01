"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";
import { EXPERIENCES } from "@/data/content";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 72%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-14">
          <p className="font-mono text-xs tracking-[0.2em] text-cyan-accent">
            03 // EXPERIENCE
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text-primary sm:text-5xl">
            From weekly executive BI to{" "}
            <span className="text-gradient-signature">production AI.</span>
          </h2>
        </div>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Static background track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-[2px] bg-white/[0.08] sm:left-4"
          />
          {/* Scroll-drawn glowing spine */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-[2px] origin-top bg-gradient-signature shadow-[0_0_16px_rgba(34,211,238,0.65)] sm:left-4"
          />

          <div className="space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: reducedMotion ? 0 : 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border border-cyan-accent bg-[#05060A] shadow-[0_0_14px_rgba(34,211,238,0.7)] sm:-left-[39px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-accent" />
                </span>

                <div className="glass-panel rounded-2xl p-6 transition-colors hover:border-violet-accent/40 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-violet-accent">
                        <BriefcaseBusiness className="h-3.5 w-3.5" />
                        <span>{exp.company}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-text-primary sm:text-2xl">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="flex flex-col items-start sm:items-end">
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-cyan-accent">
                        {exp.period}
                      </span>
                      {exp.location && (
                        <span className="mt-1 font-mono text-[11px] text-text-secondary">
                          {exp.location}
                        </span>
                      )}
                      {exp.periodNote && (
                        <span className="mt-1 font-mono text-[10px] text-amber-accent">
                          {exp.periodNote}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-text-primary/90">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {exp.impacts.map((impact, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-accent" />
                        <span>{impact}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-[#05060A]/80 px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
