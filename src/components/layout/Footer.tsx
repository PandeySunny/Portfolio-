import { SITE_CONFIG } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg py-8 transition-colors duration-200">
      <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-4 px-6 text-xs text-muted sm:flex-row sm:items-center">
        <p>
          <span className="font-medium text-ink">{SITE_CONFIG.name}</span> ·{" "}
          {SITE_CONFIG.location}
        </p>
        <p className="font-mono uppercase tracking-wider">
          AI &amp; Automation Engineer · © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
