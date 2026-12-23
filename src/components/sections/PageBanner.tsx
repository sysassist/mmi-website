import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageBannerProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
}

/** Navy inner-page header banner with localized breadcrumb trail. */
export function PageBanner({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
}: PageBannerProps) {
  return (
    <section className="bg-navy py-14 text-white lg:py-20">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/75 rtl:text-sm">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                  {index > 0 ? (
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 text-gold rtl:rotate-180"
                      aria-hidden="true"
                    />
                  ) : null}
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-white" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="max-w-3xl text-start">
          {eyebrow ? (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] rtl:text-sm rtl:tracking-normal text-gold">
              {eyebrow}
            </p>
          ) : null}

          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-balance rtl:leading-[1.35] rtl:tracking-normal text-white sm:text-5xl">
            {title}
          </h1>

          <div aria-hidden="true" className="mt-5 h-0.5 w-14 bg-gold me-auto" />

          {subtitle ? (
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
              {subtitle}
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
