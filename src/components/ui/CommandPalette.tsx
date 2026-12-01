"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  Check,
  ExternalLink,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { NAV_ITEMS, PROJECTS, SITE_CONFIG } from "@/data/content";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onOpen,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey || !isTyping)) {
        e.preventDefault();
        if (open) {
          onClose();
        } else {
          onOpen();
        }
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, onOpen]);

  const scrollTo = (id: string) => {
    onClose();
    setQuery("");
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(el, { offset: -70 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(SITE_CONFIG.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const commands = useMemo(() => {
    const navCmds = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: "Sections",
      label: `Jump to ${item.label}`,
      hint: `#${item.id}`,
      action: () => scrollTo(item.id),
      isExternal: false,
    }));

    const projectCmds = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: "Featured Projects",
      label: p.title,
      hint: p.statusTag,
      action: () => scrollTo("projects"),
      isExternal: false,
    }));

    const quickCmds = [
      {
        id: "copy-email",
        group: "Actions",
        label: copiedEmail ? "Copied email!" : `Copy email (${SITE_CONFIG.email})`,
        hint: "Clipboard",
        action: copyEmail,
        isExternal: false,
      },
      {
        id: "open-github",
        group: "Links",
        label: "Open GitHub Profile",
        hint: SITE_CONFIG.githubDisplay,
        action: () => window.open(SITE_CONFIG.github, "_blank", "noopener,noreferrer"),
        isExternal: true,
      },
      {
        id: "open-linkedin",
        group: "Links",
        label: "Open LinkedIn Profile",
        hint: SITE_CONFIG.linkedinDisplay,
        action: () => window.open(SITE_CONFIG.linkedin, "_blank", "noopener,noreferrer"),
        isExternal: true,
      },
    ];

    return [...navCmds, ...projectCmds, ...quickCmds];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [copiedEmail]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-start justify-center bg-black/70 px-4 pt-[14vh] backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-cyan-accent" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, or actions..."
                className="w-full bg-transparent text-sm text-text-primary placeholder:text-text-secondary focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-md p-1 text-text-secondary hover:bg-white/10 hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-sm text-text-secondary">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={item.action}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-white/[0.07]"
                      >
                        <div className="flex items-center gap-2.5">
                          <Terminal className="h-3.5 w-3.5 text-violet-accent" />
                          <span className="text-text-primary">{item.label}</span>
                        </div>
                        <div className="flex items-center gap-2 font-mono text-[11px] text-text-secondary">
                          <span>{item.hint}</span>
                          {item.id === "copy-email" ? (
                            copiedEmail ? (
                              <Check className="h-3.5 w-3.5 text-cyan-accent" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )
                          ) : item.isExternal ? (
                            <ExternalLink className="h-3.5 w-3.5" />
                          ) : (
                            <ArrowRight className="h-3.5 w-3.5" />
                          )}
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-[11px] text-text-secondary">
              <span>Press K anywhere to toggle</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
