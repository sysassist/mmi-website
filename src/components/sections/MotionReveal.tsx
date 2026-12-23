"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Subtle fade-up reveal on scroll that respects prefers-reduced-motion. */
export function MotionReveal({
  children,
  className,
  delay = 0,
}: MotionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
