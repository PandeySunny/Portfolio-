import { SITE_CONFIG } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#05060A] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-text-secondary sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-cyan-accent shadow-[0_0_8px_#22D3EE]" />
          <span>
            Built by <strong className="text-text-primary">{SITE_CONFIG.name}</strong> ·{" "}
            {SITE_CONFIG.location}
          </span>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px]">
          <span>Press K for quick-nav</span>
          <span className="text-white/20">|</span>
          <span>© {new Date().getFullYear()} {SITE_CONFIG.name}</span>
        </div>
      </div>
    </footer>
  );
}
