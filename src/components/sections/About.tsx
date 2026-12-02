"use client";

import Image from "next/image";
import { ABOUT_CONTENT, SITE_CONFIG } from "@/data/content";
import { Reveal } from "@/components/motion/Reveal";

export function About() {
  return (
    <section
      id="about"
      className="py-10 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-container px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Portrait framed cleanly with 1px hairline border */}
          <Reveal className="lg:col-span-5">
            <div className="mx-auto max-w-[260px] sm:max-w-sm lg:mx-0">
              <div className="overflow-hidden rounded-panel border border-border bg-surface p-3 shadow-card dark:shadow-none">
                <div className="relative aspect-[4/4.5] overflow-hidden rounded-card bg-bg">
                  <Image
                    src={ABOUT_CONTENT.portraitImage}
                    alt={ABOUT_CONTENT.portraitAlt}
                    fill
                    sizes="(max-width: 768px) 90vw, 380px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="text-sm font-medium text-ink">
                    {SITE_CONFIG.name}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {SITE_CONFIG.location}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Mindset copy */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.12] tracking-tight text-ink sm:text-5xl">
              {ABOUT_CONTENT.headlinePrefix}
              <em className="italic text-accent">
                {ABOUT_CONTENT.headlineAccent}
              </em>
              {ABOUT_CONTENT.headlineSuffix}
            </h2>

            <div className="mt-6 max-w-[65ch] space-y-4 text-base leading-[1.6] text-muted sm:text-lg">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
