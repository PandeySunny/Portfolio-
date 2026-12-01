"use client";

import { motion } from "framer-motion";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: "primary" | "ghost" | "subtle";
  className?: string;
  ariaLabel?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  ariaLabel,
  target,
  rel,
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const { ref, offset, handlers } = useMagnetic(0.24);

  const baseStyles = cn(
    "group relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#05060A] disabled:pointer-events-none disabled:opacity-50",
    variant === "primary" &&
      "bg-gradient-signature text-[#05060A] font-semibold shadow-[0_0_28px_rgba(124,92,255,0.4)] hover:shadow-[0_0_40px_rgba(34,211,238,0.55)]",
    variant === "ghost" &&
      "glass-panel text-text-primary border border-white/15 hover:border-cyan-accent/60 hover:bg-white/[0.06]",
    variant === "subtle" &&
      "border border-white/10 bg-surface text-text-secondary hover:text-text-primary hover:border-violet-accent/50",
    className
  );

  return (
    <div ref={ref} {...handlers} className="inline-block">
      <motion.div
        animate={{ x: offset.x, y: offset.y }}
        transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.4 }}
      >
        {href ? (
          <a
            href={href}
            onClick={onClick}
            aria-label={ariaLabel}
            target={target}
            rel={rel}
            data-cursor="interactive"
            className={baseStyles}
          >
            {children}
          </a>
        ) : (
          <button
            type={type}
            onClick={onClick}
            aria-label={ariaLabel}
            disabled={disabled}
            data-cursor="interactive"
            className={baseStyles}
          >
            {children}
          </button>
        )}
      </motion.div>
    </div>
  );
}
