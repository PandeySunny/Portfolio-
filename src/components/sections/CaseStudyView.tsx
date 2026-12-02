"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import type { ProjectCaseStudy } from "@/data/content";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArchitectureDiagram } from "@/components/sections/ArchitectureDiagram";
import { CareVoiceMockUI } from "@/components/sections/CareVoiceMockUI";
import { Reveal } from "@/components/motion/Reveal";

interface CaseStudyViewProps {
  project: ProjectCaseStudy;
  nextProject: ProjectCaseStudy;
}

export function CaseStudyView({ project, nextProject }: CaseStudyViewProps) {
  return (
    <div className="min-h-screen bg-bg text-ink transition-colors duration-200">
      <Header />

      <main className="py-12 sm:py-20">
        <div className="mx-auto max-w-container px-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to selected work</span>
          </Link>

          {/* Header block */}
          <Reveal className="mt-8 border-b border-border pb-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted">
              <span className="text-accent">Case Study {project.index}</span>
              <span>/</span>
              <span>{project.subtitle}</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl leading-[1.06] tracking-tight text-ink sm:text-6xl">
              {project.title}
            </h1>

            <p className="mt-5 max-w-[68ch] text-lg leading-[1.6] text-muted">
              {project.outcomeHeadline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              {project.githubIsTodo ? (
                <span className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 font-mono text-xs text-muted">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{project.githubLabel}</span>
                </span>
              ) : (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-white transition-colors hover:bg-accent-hover dark:text-[#0B0D12]"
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
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <span>{project.liveDemoLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            {project.statusNote && (
              <p className="mt-6 max-w-[78ch] rounded-lg border border-border bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
                <strong className="font-mono uppercase tracking-wider text-ink">
                  Production Status:{" "}
                </strong>
                {project.statusNote}
              </p>
            )}
          </Reveal>

          {/* Problem & Solution */}
          <div className="grid gap-10 border-b border-border py-12 md:grid-cols-12">
            <Reveal className="md:col-span-5">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                01 / Problem
              </p>
              <p className="mt-3 text-base leading-[1.6] text-ink">
                {project.problem}
              </p>
            </Reveal>

            <Reveal delay={0.06} className="md:col-span-7">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                02 / Solution
              </p>
              <p className="mt-3 text-base leading-[1.6] text-ink">
                {project.solution}
              </p>

              {project.solutionSteps && project.solutionSteps.length > 0 && (
                <ol className="mt-5 space-y-2 rounded-card border border-border bg-surface p-4 sm:p-5">
                  {project.solutionSteps.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                    >
                      <span className="mt-0.5 shrink-0 font-mono text-xs font-medium text-accent">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              )}

              <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                {project.highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Animated SVG Architecture */}
          <Reveal className="border-b border-border py-12">
            <p className="mb-4 font-mono text-xs uppercase tracking-wider text-muted">
              03 / Architecture Flow
            </p>
            <ArchitectureDiagram
              title={`${project.title} · End-to-End Pipeline`}
              steps={project.pipelineSteps}
            />

            {project.architectureLayers &&
              project.architectureLayers.length > 0 && (
                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {project.architectureLayers.map((row) => (
                    <div
                      key={row.layer}
                      className="rounded-lg border border-border bg-surface p-4"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                        {row.layer}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink">
                        {row.tech}
                      </p>
                    </div>
                  ))}
                </div>
              )}
          </Reveal>

          {/* Post-call / Mock Product UI for CareVoice 360 */}
          {project.visualType === "carevoice" && (
            <Reveal className="border-b border-border py-12">
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted">
                    04 / Post-Call Layer
                  </p>
                  <h2 className="mt-3 font-serif text-2xl text-ink sm:text-3xl">
                    Batch telemetry &amp; clinical scoring
                  </h2>
                  {project.postCallLayer && (
                    <ul className="mt-4 space-y-2.5">
                      {project.postCallLayer.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="lg:col-span-8">
                  <CareVoiceMockUI />
                </div>
              </div>
            </Reveal>
          )}

          {/* Simulated Benchmarks (when present) */}
          {project.benchmarks && (
            <Reveal className="border-b border-border py-12">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted">
                    Benchmarks (Simulated)
                  </p>
                  <h2 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
                    Engineering benchmarks from synthetic pilot queues
                  </h2>
                </div>
              </div>
              <p className="mt-3 max-w-[78ch] text-sm leading-relaxed text-muted">
                {project.benchmarks.disclaimer}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {project.benchmarks.items.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-border bg-surface p-4"
                  >
                    <p className="font-serif text-3xl leading-none text-ink">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-xs font-medium text-ink">
                      {metric.label}
                    </p>
                    {metric.note && (
                      <p className="mt-0.5 font-mono text-[11px] text-muted">
                        {metric.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {/* Compliance / Privacy & Offline Notes */}
          {project.securityNotes && (
            <Reveal className="border-b border-border py-12">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Architecture &amp; Governance
              </p>
              <h2 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
                {project.securityNotes.title}
              </h2>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {project.securityNotes.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-border bg-surface p-5"
                  >
                    <p className="font-mono text-xs uppercase tracking-wider text-accent">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {/* Stack */}
          <Reveal className="border-b border-border py-10">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Stack
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Next case study */}
          <div className="pt-10">
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex items-center justify-between rounded-panel border border-border bg-surface p-6 transition-colors hover:border-accent"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-muted">
                  Next case study
                </span>
                <p className="mt-1 font-serif text-2xl text-ink group-hover:text-accent">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
