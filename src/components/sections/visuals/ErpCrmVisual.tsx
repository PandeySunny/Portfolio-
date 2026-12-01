"use client";

import { Bot, Database, GitBranch, Users } from "lucide-react";

export function ErpCrmVisual() {
  const modules = [
    {
      title: "Recruitment ERP",
      detail: "Candidate pipeline & stage tracking",
      icon: Users,
      tag: "Partner Ops",
    },
    {
      title: "CRM Workflows",
      detail: "Automated follow-ups & account sync",
      icon: GitBranch,
      tag: "Automation",
    },
    {
      title: "Claude RAG Bot",
      detail: "Domain Q&A over company records",
      icon: Bot,
      tag: "Claude API",
    },
    {
      title: "Supabase Core",
      detail: "Postgres, auth & row-level isolation",
      icon: Database,
      tag: "Backend",
    },
  ];

  return (
    <div className="flex h-full min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#05060A]/90 p-4">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <span className="font-mono text-[11px] font-medium text-text-primary">
          PARTNER_SUITE // ERP + CRM + RAG
        </span>
        <span className="rounded-full border border-amber-accent/35 bg-amber-accent/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-accent">
          Supabase + Claude
        </span>
      </div>

      <div className="my-4 grid grid-cols-2 gap-2.5">
        {modules.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.title}
              className="rounded-lg border border-white/[0.08] bg-surface/75 p-3 transition-colors hover:border-violet-accent/45"
            >
              <div className="flex items-center justify-between">
                <Icon className="h-4 w-4 text-violet-accent" />
                <span className="font-mono text-[9px] uppercase tracking-wider text-cyan-accent">
                  {mod.tag}
                </span>
              </div>
              <p className="mt-2 font-display text-xs font-semibold text-text-primary">
                {mod.title}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-text-secondary">
                {mod.detail}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2 font-mono text-[10px] text-text-secondary">
        Built for partner companies at Opulence Business Solutions
      </div>
    </div>
  );
}
