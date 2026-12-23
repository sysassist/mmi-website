import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  tone?: "light" | "dark";
  className?: string;
}

/** Section header with gold eyebrow, serif title, and short gold rule. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "start",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-2xl",
        isCentered ? "mx-auto text-center" : "text-start",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "text-xs font-semibold uppercase tracking-[0.2em] rtl:text-sm rtl:tracking-normal",
            isDark ? "text-gold" : "text-gold-dark",
          )}
        >
          {eyebrow}
        </p>
      ) : null}

      <h2
        className={cn(
          "mt-3 font-serif text-3xl font-semibold text-balance tracking-tight rtl:leading-[1.35] rtl:tracking-normal sm:text-4xl",
          isDark ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>

      <div
        aria-hidden="true"
        className={cn(
          "mt-4 h-0.5 w-14 bg-gold",
          isCentered ? "mx-auto" : "me-auto",
        )}
      />

      {subtitle ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            isDark ? "text-white/80" : "text-ink/80",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
