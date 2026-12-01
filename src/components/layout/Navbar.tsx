"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Command, Menu, Sparkles, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/content";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const sectionIds = NAV_ITEMS.map((item) => item.id);
  const activeId = useActiveSection(sectionIds);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-4 right-0 left-0 z-50 mx-auto max-w-6xl px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="glass-panel flex items-center justify-between rounded-full px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] sm:px-5"
      >
        {/* Brand mark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("hero");
          }}
          className="flex items-center gap-2.5 rounded-full py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-signature font-display text-xs font-bold text-[#05060A]">
            SP
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-text-primary">
            {SITE_CONFIG.name}
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent",
                  isActive
                    ? "text-text-primary"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.08]"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette (Press K)"
            title="Quick navigation (K)"
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-text-secondary transition-colors hover:border-cyan-accent/50 hover:text-text-primary sm:inline-flex"
          >
            <Command className="h-3 w-3 text-cyan-accent" />
            <span>K</span>
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("contact");
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-signature px-4 py-1.5 text-xs font-semibold text-[#05060A] shadow-[0_0_20px_rgba(124,92,255,0.4)] transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Hire me</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-text-primary md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass-panel mt-2 rounded-2xl p-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors",
                    activeId === item.id
                      ? "bg-white/[0.08] text-text-primary"
                      : "text-text-secondary hover:bg-white/[0.04] hover:text-text-primary"
                  )}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-text-secondary">
                    0{item.shortcut}
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommandPalette();
                }}
                className="mt-1 flex items-center justify-between rounded-xl border border-white/10 px-3.5 py-2.5 text-left font-mono text-xs text-cyan-accent"
              >
                <span>Quick Command Palette</span>
                <span>Press K</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
