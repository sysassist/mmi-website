import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  MessageCircle,
  SatelliteDish,
  Truck,
} from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CTA } from "@/components/sections/CTA";
import { PageBanner } from "@/components/sections/PageBanner";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  getHomeContent,
  getServiceBySlug,
  getServices,
  getSiteConfig,
} from "@/lib/content";
import { buildLocalizedMetadata } from "@/lib/seo";
import type { Locale } from "@/types/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const typedLocale: Locale = hasLocale(routing.locales, locale)
    ? (locale as Locale)
    : "en";
  const service = await getServiceBySlug(slug, typedLocale);

  if (!service) {
    return {};
  }

  return buildLocalizedMetadata({
    locale: typedLocale,
    path: `/services/${service.slug}`,
    title: service.title,
    description: service.summary,
  });
}

const iconMap = {
  truck: Truck,
  cpu: Cpu,
  "satellite-dish": SatelliteDish,
  "clipboard-check": ClipboardCheck,
} as const;

export async function generateStaticParams() {
  const services = await getServices("en");
  return routing.locales.flatMap((locale) =>
    services.map((service) => ({
      locale,
      slug: service.slug,
    })),
  );
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const typedLocale = locale as Locale;

  const [site, home, service, allServices, tNav, tCommon, tServices] =
    await Promise.all([
      getSiteConfig(typedLocale),
      getHomeContent(typedLocale),
      getServiceBySlug(slug, typedLocale),
      getServices(typedLocale),
      getTranslations({ locale: typedLocale, namespace: "nav" }),
      getTranslations({ locale: typedLocale, namespace: "common" }),
      getTranslations({ locale: typedLocale, namespace: "services" }),
    ]);

  if (!service) {
    notFound();
  }

  const Icon = iconMap[service.icon];
  const otherServices = allServices.filter((s) => s.slug !== service.slug);
  const whatsappText = encodeURIComponent(
    tServices("whatsappServiceMessage", { service: service.title }),
  );
  const whatsappUrl = `${site.contact.whatsappHref}?text=${whatsappText}`;

  return (
    <main className="flex-1">
      <PageBanner
        eyebrow={tServices("eyebrow")}
        title={service.title}
        subtitle={service.summary}
        breadcrumbs={[
          { label: tCommon("breadcrumbHome"), href: "/" },
          { label: tNav("services"), href: "/services" },
          { label: service.title },
        ]}
      />

      <Section surface="white">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 border-b border-navy/10 pb-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] bg-navy text-gold">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <SectionHeading
                eyebrow={tServices("scopeEyebrow")}
                title={service.title}
              />
            </div>

            <Button asChild variant="primary" size="lg" className="shrink-0">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {tServices("enquireService", { service: service.title })}
                </span>
              </a>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {service.scopeGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-[8px] border border-navy/10 bg-ivory/70 p-6 text-start sm:p-8"
              >
                <h3 className="font-serif text-xl font-semibold text-navy rtl:leading-[1.35]">
                  {group.title}
                </h3>
                <div aria-hidden="true" className="mt-3 h-0.5 w-10 bg-gold me-auto" />

                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink/85 sm:text-base">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-gold-dark"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section surface="ivory">
        <Container>
          <SectionHeading
            eyebrow={tServices("eyebrow")}
            title={tServices("otherServices")}
          />

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group flex items-center justify-between gap-4 rounded-[8px] border border-navy/10 bg-white p-5 text-start shadow-xs transition-all hover:border-gold hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <div>
                  <h3 className="font-serif text-base font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-ink/70 rtl:text-sm">
                    {item.summary}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-gold-dark transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <CTA cta={home.closingCta} site={site} locale={typedLocale} />
    </main>
  );
}
