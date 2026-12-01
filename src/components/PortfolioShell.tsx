"use client";

import { useState } from "react";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Preloader } from "@/components/ui/Preloader";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";

export function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#05060A] text-text-primary">
        {/* Subtle noise grain overlay */}
        <div
          aria-hidden="true"
          className="bg-noise pointer-events-none fixed inset-0 z-[60] opacity-70"
        />

        <Preloader />
        <CustomCursor />
        <ScrollProgress />
        <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />
        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onOpen={() => setCommandOpen(true)}
        />

        <main id="main-content">
          <Hero />
          <ProofStrip />
          <About />
          <Projects />
          <Experience />
          <Skills />
          <Certifications />
          <Contact />
        </main>

        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
