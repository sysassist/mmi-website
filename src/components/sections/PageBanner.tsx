import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageBannerImage {
  src: string;
  alt: string;
  uncropped?: boolean;
}

export interface PageBannerProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
  image?: PageBannerImage;
}

/** Compact navy inner-page header banner with breadcrumb and optional split image on tablet/desktop. */
export function PageBanner({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  image,
}: PageBannerProps) {
  return (
    <section className="bg-navy py-7 text-white md:py-10">
      <Container>
        <div
          className={cn(
            image && "md:grid md:grid-cols-12 md:items-center md:gap-8",
          )}
        >
          <div className={cn(image ? "md:col-span-8" : "w-full")}>
            <nav aria-label="Breadcrumb" className="mb-2.5">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/75 rtl:text-sm">
                {breadcrumbs.map((crumb, index) => {
                  const isLast = index === breadcrumbs.length - 1;
                  return (
                    <li
                      key={`${crumb.label}-${index}`}
                      className="flex items-center gap-1.5"
                    >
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

            <div className="text-start">
              {eyebrow ? (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] rtl:text-sm rtl:tracking-normal text-gold">
                  {eyebrow}
                </p>
              ) : null}

              <h1 className="mt-1.5 font-serif text-[28px] font-semibold leading-tight tracking-tight text-balance rtl:leading-[1.35] rtl:tracking-normal text-white sm:text-4xl lg:text-[40px]">
                {title}
              </h1>

              <div aria-hidden="true" className="mt-3 h-0.5 w-14 bg-gold me-auto" />

              {subtitle ? (
                <p className="mt-3 max-w-[65ch] text-start text-[15px] leading-[1.65] text-white/80 sm:text-pretty sm:text-base">
                  {subtitle}
                </p>
              ) : null}
            </div>
          </div>

          {image ? (
            <div className="hidden md:col-span-4 md:block">
              <div
                className={cn(
                  "relative h-36 w-full overflow-hidden rounded-[8px] border border-gold/50 lg:h-40",
                  image.uncropped ? "bg-white p-1.5" : "bg-navy-deep",
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 0px, (max-width: 1280px) 34vw, 400px"
                  className={cn(
                    image.uncropped ? "object-contain p-1" : "object-cover object-center",
                  )}
                />
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
