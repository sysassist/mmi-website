import type { Metadata } from "next";
import {
  ArrowRight,
  ClipboardCheck,
  Cpu,
  SatelliteDish,
  Truck,
} from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CTA } from "@/components/sections/CTA";
import { PageBanner } from "@/components/sections/PageBanner";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getHomeContent, getServices, getSiteConfig } from "@/lib/content";
import { buildLocalizedMetadata } from "@/lib/seo";
import type { Locale } from "@/types/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale: Locale = hasLocale(routing.locales, locale)
    ? (locale as Locale)
    : "en";
  const tServices = await getTranslations({
    locale: typedLocale,
    namespace: "services",
  });

  return buildLocalizedMetadata({
    locale: typedLocale,
    path: "/services",
    title: tServices("title"),
    description: tServices("subtitle"),
  });
}

const iconMap = {
  truck: Truck,
  cpu: Cpu,
  "satellite-dish": SatelliteDish,
  "clipboard-check": ClipboardCheck,
} as const;

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const typedLocale = locale as Locale;

  const [site, home, services, tNav, tCommon, tServices] = await Promise.all([
    getSiteConfig(typedLocale),
    getHomeContent(typedLocale),
    getServices(typedLocale),
    getTranslations({ locale: typedLocale, namespace: "nav" }),
    getTranslations({ locale: typedLocale, namespace: "common" }),
    getTranslations({ locale: typedLocale, namespace: "services" }),
  ]);

  return (
    <main className="flex-1">
      <PageBanner
        eyebrow={tServices("eyebrow")}
        title={tServices("title")}
        subtitle={tServices("subtitle")}
        breadcrumbs={[
          { label: tCommon("breadcrumbHome"), href: "/" },
          { label: tNav("services") },
        ]}
      />

      <Section surface="white" className="pt-10 lg:pt-14">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col justify-between rounded-[8px] border border-navy/10 bg-ivory/60 p-8 text-start shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-gold hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-[8px] bg-navy text-gold">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>

                    <h2 className="mt-5 font-serif text-2xl font-semibold text-navy rtl:leading-[1.35]">
                      {service.title}
                    </h2>

                    <p className="mt-3 max-w-[65ch] text-start text-[15px] leading-[1.65] text-ink/80 sm:text-pretty sm:text-base">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                    <span>{tCommon("exploreService")}</span>
                    <ArrowRight
                      className="h-4 w-4 text-gold-dark transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      <CTA cta={home.closingCta} site={site} locale={typedLocale} />
    </main>
  );
}
