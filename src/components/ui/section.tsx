import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type SectionSurface = "white" | "ivory" | "navy" | "navy-deep";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  surface?: SectionSurface;
}

const surfaceClasses: Record<SectionSurface, string> = {
  white: "bg-white text-ink",
  ivory: "bg-ivory text-ink",
  navy: "bg-navy text-white",
  "navy-deep": "bg-navy-deep text-white",
};

/** Page section with 56px mobile / 96px desktop vertical rhythm. */
export function Section({
  surface = "white",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("py-14 lg:py-24", surfaceClasses[surface], className)}
      {...props}
    />
  );
}
