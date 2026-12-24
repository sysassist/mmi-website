"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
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

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Accessible full-height mobile navigation drawer rendered in a document.body portal. */
export function MobileNav({ site }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const tCommon = useTranslations("common");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const closeDrawer = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer();
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closeDrawer]);

  return (
    <div className="xl:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={tCommon("openMenu")}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        className="inline-flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-[8px] border border-navy/15 text-navy transition-colors hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              className="fixed inset-0 z-[60] flex h-dvh justify-end bg-navy-deep/60 backdrop-blur-xs"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  closeDrawer();
                }
              }}
            >
              <div
                ref={drawerRef}
                id="mobile-nav-drawer"
                role="dialog"
                aria-modal="true"
                aria-label={site.companyName}
                className="flex h-dvh w-full max-w-xs flex-col justify-between overflow-y-auto bg-white px-5 py-6 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-navy/10 pb-4">
                    <div className="flex min-w-0 items-center gap-2">
                      <Image
                        src={site.logo.src}
                        alt={site.logo.alt}
                        width={90}
                        height={32}
                        className="h-6 w-auto shrink-0 object-contain"
                      />
                      <div className="min-w-0 text-start">
                        <p className="whitespace-nowrap font-serif text-[11px] font-semibold leading-tight text-navy">
                          {site.companyName}
                        </p>
                        <p className="whitespace-nowrap text-[10px] font-medium text-gold-dark rtl:text-xs">
                          {site.certification}
                        </p>
                      </div>
                    </div>
                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={closeDrawer}
                      aria-label={tCommon("closeMenu")}
                      className="inline-flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-[8px] text-navy transition-colors hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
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
                          onClick={closeDrawer}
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

                <div className="mt-6 space-y-3 border-t border-navy/10 pt-6">
                  <a
                    href={site.contact.phoneHref}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] border border-navy/15 px-4 text-sm font-medium text-navy transition-colors hover:bg-ivory"
                  >
                    <Phone className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                    <span dir="ltr">{site.contact.phoneDisplay}</span>
                  </a>

                  <Button asChild variant="primary" className="w-full">
                    <Link href={site.ctaButton.href} onClick={closeDrawer}>
                      {site.ctaButton.label}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
