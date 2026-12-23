"use client";

import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/content";

export interface LanguageSwitcherProps {
  className?: string;
}

/** Switches between English and Arabic while preserving the current route. */
export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const tCommon = useTranslations("common");
  const nextLocale: Locale = locale === "en" ? "ar" : "en";

  return (
    <Link
      href={pathname || "/"}
      locale={nextLocale}
      aria-label={tCommon("switchLanguageLabel")}
      className={cn(
        "inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] border border-navy/15 px-3 py-1.5 text-sm font-medium text-navy transition-colors hover:border-gold hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        className,
      )}
    >
      <Globe className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
      <span>{tCommon("languageSwitcher")}</span>
    </Link>
  );
}
