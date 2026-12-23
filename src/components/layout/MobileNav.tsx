"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { SiteConfig } from "@/types/content";

export interface MobileNavProps {
  site: SiteConfig;
}

/** Accessible slide-over navigation drawer for mobile viewports. */
export function MobileNav({ site }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const tCommon = useTranslations("common");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={tCommon("openMenu")}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-navy/15 text-navy transition-colors hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-navy-deep/60 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={site.companyName}
            className="flex h-full w-full max-w-xs flex-col justify-between bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-navy/10 pb-4">
                <span className="font-serif text-lg font-semibold text-navy">
                  {site.shortName}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={tCommon("closeMenu")}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] text-navy transition-colors hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation" className="mt-6 flex flex-col gap-1">
                {site.navLinks.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex min-h-[44px] items-center rounded-[8px] px-3 text-base font-medium transition-colors",
                        isActive
                          ? "bg-ivory text-navy font-semibold"
                          : "text-ink/80 hover:bg-ivory hover:text-navy",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-6 border-t border-navy/10 pt-6">
                <LanguageSwitcher className="w-full justify-center" />
              </div>
            </div>

            <div className="space-y-3 border-t border-navy/10 pt-6">
              <a
                href={site.contact.phoneHref}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] border border-navy/15 px-4 text-sm font-medium text-navy transition-colors hover:bg-ivory"
              >
                <Phone className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                <span dir="ltr">{site.contact.phoneDisplay}</span>
              </a>

              <Button asChild variant="primary" className="w-full">
                <Link href={site.ctaButton.href} onClick={() => setOpen(false)}>
                  {site.ctaButton.label}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
