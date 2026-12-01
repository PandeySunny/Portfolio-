"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, CheckCircle2 } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/content";
import { TiltCard } from "@/components/ui/TiltCard";
import { TechMarquee } from "@/components/ui/TechMarquee";
import { CareVoiceVisual } from "./visuals/CareVoiceVisual";
import { RagPipelineVisual } from "./visuals/RagPipelineVisual";
import { ErpCrmVisual } from "./visuals/ErpCrmVisual";
import { FinSightVisual } from "./visuals/FinSightVisual";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

gsap.registerPlugin(ScrollTrigger);

function renderVisual(type: ProjectItem["visualType"]) {
  switch (type) {
    case "carevoice":
      return <CareVoiceVisual />;
    case "rag":
      return <RagPipelineVisual />;
    case "erp":
      return <ErpCrmVisual />;
    case "finsight":
      return <FinSightVisual />;
  }
}

export function Projects() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionSafe();
  const [todoNotice, setTodoNotice] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 120);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.9,
          start: "top top",
          end: () => `+=${getScrollAmount() + 200}`,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string,
    label: string
  ) => {
    if (url.startsWith("#todo")) {
      e.preventDefault();
      setTodoNotice(
        `${label} URL is marked as TODO in /data/content.ts — swap the placeholder link before deploying.`
      );
      window.setTimeout(() => setTodoNotice(null), 3500);
      return;
    }

    if (url.startsWith("#")) {
      e.preventDefault();
      const targetEl = document.getElementById(url.slice(1));
      if (!targetEl) return;
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
      if (lenis) {
        lenis.scrollTo(targetEl, { offset: -64 });
      } else {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section id="projects" className="relative">
      <TechMarquee />

      <div ref={sectionRef} className="relative overflow-hidden py-20 lg:py-24">
        {/* Ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-violet-accent/10 blur-[150px]"
        />

        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-cyan-accent">
                02 // FEATURED SYSTEMS
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text-primary sm:text-5xl">
                AI systems shipped for{" "}
                <span className="text-gradient-signature">real operations.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-text-secondary">
              Scroll to explore each architecture—from 8 kHz multilingual voice pipelines to cited document intelligence.
            </p>
          </div>
        </div>

        {/* Horizontal track on lg+, vertical stack on mobile */}
        <div
          ref={trackRef}
          className="mx-auto flex max-w-6xl flex-col gap-8 px-6 lg:mx-0 lg:max-w-none lg:flex-row lg:items-stretch lg:gap-10 lg:px-[max(1.5rem,calc((100vw-72rem)/2))]"
        >
          {PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className="w-full shrink-0 lg:w-[min(86vw,960px)]"
            >
              <TiltCard
                glowColor={
                  idx === 0
                    ? "rgba(34, 211, 238, 0.18)"
                    : idx === 1
                    ? "rgba(124, 92, 255, 0.22)"
                    : "rgba(255, 181, 71, 0.16)"
                }
                className="h-full p-6 sm:p-8"
              >
                <div className="grid h-full min-w-0 gap-8 lg:grid-cols-12">
                  {/* Left details */}
                  <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs text-cyan-accent">
                          {project.indexLabel}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 font-mono text-[11px] text-text-secondary">
                          {project.statusTag}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-violet-accent">
                        {project.subtitle}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-text-primary/90 sm:text-base">
                        {project.outcome}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {project.highlights.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-text-secondary sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-accent" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      {/* Tech chips */}
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="max-w-full break-words rounded-lg border border-white/10 bg-[#05060A]/80 px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action buttons */}
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                          href={project.liveDemoUrl}
                          onClick={(e) =>
                            handleLinkClick(
                              e,
                              project.liveDemoUrl,
                              `${project.title} Live Demo`
                            )
                          }
                          target={
                            project.liveDemoUrl.startsWith("#")
                              ? undefined
                              : "_blank"
                          }
                          rel={
                            project.liveDemoUrl.startsWith("#")
                              ? undefined
                              : "noopener noreferrer"
                          }
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-signature px-4 py-2 text-xs font-semibold text-[#05060A] shadow-[0_0_20px_rgba(124,92,255,0.3)] transition-transform hover:scale-[1.02]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>{project.liveDemoLabel ?? "Live demo"}</span>
                          {project.liveDemoUrl.startsWith("#todo") && (
                            <span className="rounded bg-black/20 px-1.5 py-0.5 font-mono text-[9px] uppercase">
                              TODO
                            </span>
                          )}
                        </a>

                        <a
                          href={project.githubUrl}
                          onClick={(e) =>
                            handleLinkClick(
                              e,
                              project.githubUrl,
                              `${project.title} GitHub`
                            )
                          }
                          target={
                            project.githubUrl.startsWith("#")
                              ? undefined
                              : "_blank"
                          }
                          rel={
                            project.githubUrl.startsWith("#")
                              ? undefined
                              : "noopener noreferrer"
                          }
                          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-text-primary transition-colors hover:border-cyan-accent/55 hover:bg-white/[0.07]"
                        >
                          <Github className="h-3.5 w-3.5 text-cyan-accent" />
                          <span>{project.githubLabel ?? "GitHub"}</span>
                          {project.githubUrl.startsWith("#todo") && (
                            <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] uppercase text-amber-accent">
                              TODO
                            </span>
                          )}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right interactive system visual */}
                  <div className="min-w-0 lg:col-span-5">{renderVisual(project.visualType)}</div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>

      {/* TODO link toast */}
      <AnimatePresence>
        {todoNotice && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="glass-panel fixed right-6 bottom-6 z-50 max-w-sm rounded-xl border border-amber-accent/40 px-4 py-3 text-xs text-text-primary shadow-xl"
          >
            <span className="font-mono font-semibold text-amber-accent">
              Placeholder Link:{" "}
            </span>
            {todoNotice}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
