"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

export interface CountUpValueProps {
  value: string;
  durationMs?: number;
}

/**
 * Renders the real stat value in SSR HTML, then animates once from 2 to target
 * when scrolled into view (respecting prefers-reduced-motion).
 */
export function CountUpValue({ value, durationMs = 2200 }: CountUpValueProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();

  const match = value.match(/^(\d+)(.*)$/);
  const hasNumber = Boolean(match);
  const target = match ? Number.parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  const startValue = Math.min(2, target);

  // Initialize with real target value so SSR HTML always contains accurate stats.
  const [displayCount, setDisplayCount] = useState<number>(target);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!hasNumber || !isInView || prefersReducedMotion || animatedRef.current) {
      return;
    }

    let frameId = 0;
    let startTime: number | null = null;

    const step = (now: number) => {
      if (startTime === null) {
        startTime = now;
      }
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(startValue + eased * (target - startValue));
      setDisplayCount(nextValue);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      } else {
        animatedRef.current = true;
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [durationMs, hasNumber, isInView, prefersReducedMotion, startValue, target]);

  if (!hasNumber) {
    return <span>{value}</span>;
  }

  return (
    <span ref={ref} className="tabular-nums">
      {prefersReducedMotion ? target : displayCount}
      {suffix}
    </span>
  );
}
