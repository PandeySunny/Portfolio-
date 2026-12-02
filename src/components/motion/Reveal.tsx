"use client";

import { motion } from "framer-motion";
import { useReveal } from "@/hooks/useReveal";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const revealProps = useReveal({ delay });

  return (
    <motion.div {...revealProps} className={className}>
      {children}
    </motion.div>
  );
}
