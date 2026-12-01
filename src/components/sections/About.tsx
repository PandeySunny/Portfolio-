"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ABOUT_CONTENT, SITE_CONFIG } from "@/data/content";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function About() {
  const reducedMotion = useReducedMotionSafe();

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Portrait with Glowing Frame */}
          <motion.div
            initial={{ opacity: 0, x: reducedMotion ? 0 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-signature opacity-45 blur-xl"
              />
              <div className="glass-panel relative overflow-hidden rounded-3xl border border-white/15 p-4 sm:p-5">
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl border border-white/10 bg-[#05060A]">
                  <Image
                    src={ABOUT_CONTENT.portraitImage}
                    alt={ABOUT_CONTENT.portraitAlt}
                    fill
                    sizes="(max-width: 768px) 90vw, 380px"
                    className="object-cover object-top"
                    priority={false}
                  />
                  {/* Subtle dark edge vignette & ambient tint */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060A] via-[#05060A]/15 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(34,211,238,0.16),transparent_45%)]"
                  />

                  {/* Telemetry overlay badge */}
                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl border border-white/15 bg-[#05060A]/80 px-3.5 py-2.5 backdrop-blur-md">
                    <div>
                      <p className="font-display text-sm font-semibold text-text-primary">
                        {SITE_CONFIG.name}
                      </p>
                      <p className="font-mono text-[11px] text-text-secondary">
                        {SITE_CONFIG.location}
                      </p>
                    </div>
                    <span className="flex items-center gap-1.5 rounded-full border border-cyan-accent/35 bg-cyan-accent/10 px-2.5 py-1 font-mono text-[10px] text-cyan-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-accent" />
                      Builder
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs tracking-[0.2em] text-cyan-accent">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text-primary sm:text-5xl">
              {ABOUT_CONTENT.headline}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-text-secondary sm:text-lg">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {ABOUT_CONTENT.principles.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.08] bg-surface/70 p-4"
                >
                  <span className="font-mono text-xs text-violet-accent">
                    {item.label}
                  </span>
                  <p className="mt-1.5 text-xs font-medium leading-relaxed text-text-primary">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
