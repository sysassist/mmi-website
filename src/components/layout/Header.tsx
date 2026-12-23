"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { MobileNav } from "@/components/layout/MobileNav";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { SiteConfig } from "@/types/content";

export interface HeaderProps {
  site: SiteConfig;
}

/** Sticky white corporate header with logo, navigation, language switcher, and quote CTA. */
export function Header({ site }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-navy/10 bg-white/95 backdrop-blur-sm transition-shadow duration-200",
        scrolled ? "shadow-md" : "shadow-none",
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="flex min-w-0 shrink-0 items-center gap-2.5 rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 sm:gap-3.5"
          >
            <Image
              src={site.logo.src}
              alt={site.logo.alt}
              width={142}
              height={52}
              className="h-9 w-auto shrink-0 object-contain sm:h-12"
              priority
            />
            <div className="text-start">
              <p className="whitespace-nowrap font-serif text-[11px] font-semibold leading-tight text-navy min-[390px]:text-xs sm:text-base">
                {site.companyName}
              </p>
              <p className="whitespace-nowrap text-[11px] font-medium text-gold-dark rtl:text-xs sm:text-xs sm:rtl:text-sm">
                {site.certification}
              </p>
            </div>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 xl:flex"
          >
            {site.navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    if (item.href === "/" && pathname === "/") {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  className={cn(
                    "relative whitespace-nowrap rounded-[8px] px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                    isActive
                      ? "text-navy font-semibold"
                      : "text-ink/75 hover:bg-ivory hover:text-navy",
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 bottom-1 h-0.5 bg-gold"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <LanguageSwitcher className="hidden whitespace-nowrap xl:inline-flex" />
            <Button
              asChild
              variant="primary"
              size="sm"
              className="hidden whitespace-nowrap sm:inline-flex"
            >
              <Link href={site.ctaButton.href}>{site.ctaButton.label}</Link>
            </Button>
            <MobileNav site={site} />
          </div>
        </div>
      </Container>
    </header>
  );
}
