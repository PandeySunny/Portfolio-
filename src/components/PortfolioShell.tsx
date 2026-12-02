"use client";

import { Header } from "@/components/layout/Header";
import { SideRail } from "@/components/layout/SideRail";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ProofRow } from "@/components/sections/ProofRow";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Capabilities } from "@/components/sections/Capabilities";
import { Contact } from "@/components/sections/Contact";

export function PortfolioShell() {
  return (
    <div className="min-h-screen bg-bg text-ink transition-colors duration-200">
      <Header />
      <SideRail />

      <main id="main-content">
        <Hero />
        <ProofRow />
        <About />
        <Projects />
        <Experience />
        <Capabilities />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
