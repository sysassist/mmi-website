import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** CSS-only subtle fade-up reveal; content remains visible even without JS. */
export function MotionReveal({
  children,
  className,
  delay = 0,
}: MotionRevealProps) {
  return (
    <div
      style={delay > 0 ? { animationDelay: `${Math.round(delay * 1000)}ms` } : undefined}
      className={cn("animate-fade-up", className)}
    >
      {children}
    </div>
  );
}
