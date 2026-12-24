import {
  ArrowRight,
  ClipboardCheck,
  Cpu,
  SatelliteDish,
  Truck,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";
import type { Locale, ServiceItem } from "@/types/content";

export interface ServicesGridProps {
  eyebrow: string;
  title: string;
  services: ServiceItem[];
  locale: Locale;
}

const iconMap = {
  truck: Truck,
  cpu: Cpu,
  "satellite-dish": SatelliteDish,
  "clipboard-check": ClipboardCheck,
} as const;

/** Four-card services overview rendered on a navy background. */
export async function ServicesGrid({
  eyebrow,
  title,
  services,
  locale,
}: ServicesGridProps) {
  const tCommon = await getTranslations({ locale, namespace: "common" });

  return (
    <Section surface="navy">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} tone="dark" />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <MotionReveal key={service.slug} delay={index * 0.05}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col justify-between rounded-[8px] border border-white/15 bg-navy-deep/70 p-6 text-start transition-all duration-200 hover:-translate-y-1 hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-[8px] border border-gold/30 bg-gold/10 text-gold">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-start text-[15px] leading-[1.65] text-white/75 sm:text-pretty sm:text-sm">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                    <span>{tCommon("exploreService")}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
