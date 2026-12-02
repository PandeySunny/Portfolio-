"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "@/data/content";
import { Reveal } from "@/components/motion/Reveal";
import { ArchitectureDiagram } from "@/components/sections/ArchitectureDiagram";

export function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-border py-10 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-container px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
            03 / SELECTED WORK
          </p>
          <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-serif text-3xl leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Production systems built for{" "}
              <em className="italic text-accent">measurable</em> workflows.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Each system pairs modern LLM or voice models with deterministic guardrails, clean APIs, and verifiable outputs.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 divide-y divide-border border-y border-border sm:mt-12">
          {PROJECTS.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={idx * 0.04}
              className="py-7 sm:py-12"
            >
              <article className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                {/* Left case-study summary */}
                <div className="min-w-0 lg:col-span-5">
                  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted">
                    <span className="text-accent">{project.index}</span>
                    <span>/</span>
                    <span className="truncate">{project.subtitle}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl leading-tight tracking-tight text-ink sm:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.6] text-ink">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      Problem:{" "}
                    </span>
                    {project.problem}
                  </p>

                  <p className="mt-2.5 text-sm leading-[1.6] text-muted">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink">
                      Solution:{" "}
                    </span>
                    {project.solution}
                  </p>

                  {/* 3-5 tech chips */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover dark:text-[#0B0D12]"
                    >
                      <span>Read case study</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>

                    {project.githubIsTodo ? (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{project.githubLabel}</span>
                      </span>
                    ) : (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>{project.githubLabel}</span>
                      </a>
                    )}

                    {project.liveDemoIsTodo ? (
                      <span className="font-mono text-xs text-muted">
                        {project.liveDemoLabel}
                      </span>
                    ) : (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
                      >
                        <span>{project.liveDemoLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right animated SVG architecture diagram */}
                <div className="min-w-0 lg:col-span-7">
                  <ArchitectureDiagram
                    title={`${project.title} · Architecture`}
                    steps={project.pipelineSteps}
                    compact
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
