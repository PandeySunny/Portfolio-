"use client";

import { Activity, Layers, ShieldAlert, TrendingUp } from "lucide-react";

export function FinSightVisual() {
  const models = [
    {
      title: "Fraud & Anomaly",
      detail: "Isolation Forest · top anomalous scores",
      icon: ShieldAlert,
      tag: "2% Threshold",
    },
    {
      title: "Segmentation",
      detail: "K-Means & DBSCAN behavioral clusters",
      icon: Layers,
      tag: "Unsupervised",
    },
    {
      title: "Fraud Classifier",
      detail: "Gradient Boosting + ROC-AUC scoring",
      icon: TrendingUp,
      tag: "Supervised",
    },
    {
      title: "Risk & PCA",
      detail: "4-tier quantile risk & dimensionality view",
      icon: Activity,
      tag: "Live Render App",
    },
  ];

  return (
    <div className="flex h-full min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#05060A]/90 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <span className="font-mono text-[11px] font-medium text-text-primary">
          FINSIGHT_ML // Financial Engine
        </span>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-cyan-accent/35 bg-cyan-accent/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-accent">
          Live Deployment
        </span>
      </div>

      <div className="my-4 grid grid-cols-2 gap-2.5">
        {models.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.title}
              className="rounded-lg border border-white/[0.08] bg-surface/75 p-3 transition-colors hover:border-cyan-accent/45"
            >
              <div className="flex items-center justify-between gap-1">
                <Icon className="h-4 w-4 shrink-0 text-cyan-accent" />
                <span className="truncate font-mono text-[9px] uppercase tracking-wider text-violet-accent">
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
        Deployed on Render · Automated ML &amp; risk stratification
      </div>
    </div>
  );
}
