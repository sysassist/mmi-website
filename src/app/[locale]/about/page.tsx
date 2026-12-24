import type { Metadata } from "next";
import {
  Award,
  Briefcase,
  Building2,
  Cog,
  Cpu,
  Droplets,
  Factory,
  Fuel,
  GraduationCap,
  HardHat,
  HeartPulse,
  Landmark,
  UtensilsCrossed,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CTA } from "@/components/sections/CTA";
import { PageBanner } from "@/components/sections/PageBanner";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getAboutContent, getHomeContent, getSiteConfig } from "@/lib/content";
import { buildLocalizedMetadata } from "@/lib/seo";
import type { Locale, SectorIconName } from "@/types/content";

const sectorIconMap: Record<SectorIconName, typeof Building2> = {
  "building-2": Building2,
  wrench: Wrench,
  zap: Zap,
  droplets: Droplets,
  fuel: Fuel,
  wind: Wind,
  cog: Cog,
  "hard-hat": HardHat,
  "utensils-crossed": UtensilsCrossed,
  cpu: Cpu,
  factory: Factory,
  briefcase: Briefcase,
  "graduation-cap": GraduationCap,
  "heart-pulse": HeartPulse,
  landmark: Landmark,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale: Locale = hasLocale(routing.locales, locale)
    ? (locale as Locale)
    : "en";
  const about = await getAboutContent(typedLocale);

  return buildLocalizedMetadata({
    locale: typedLocale,
    path: "/about",
    title: about.title,
    description: about.paragraphs[0] ?? about.mission.body,
  });
}

export default async function AboutPage({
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

  const [site, home, about, tNav, tCommon, tAbout] = await Promise.all([
    getSiteConfig(typedLocale),
    getHomeContent(typedLocale),
    getAboutContent(typedLocale),
    getTranslations({ locale: typedLocale, namespace: "nav" }),
    getTranslations({ locale: typedLocale, namespace: "common" }),
    getTranslations({ locale: typedLocale, namespace: "about" }),
  ]);

  return (
    <main className="flex-1">
      <PageBanner
        eyebrow={about.eyebrow}
        title={about.title}
        breadcrumbs={[
          { label: tCommon("breadcrumbHome"), href: "/" },
          { label: tNav("about") },
        ]}
      />

      <Section surface="white" className="pt-10 lg:pt-14">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 text-start lg:col-span-8">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-[65ch] text-start text-[15px] leading-[1.65] text-ink/85 sm:text-pretty sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="rounded-[8px] border border-navy/10 bg-ivory p-6 text-start lg:col-span-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] bg-navy text-gold">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 font-serif text-2xl font-semibold text-navy">
                {tAbout("sinceLabel")}
              </p>
              <p className="mt-2 text-sm font-medium text-gold-dark">
                {site.certification}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                {site.contact.address}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="ivory">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[8px] border border-navy/10 bg-white p-8 text-start shadow-xs">
              <h2 className="font-serif text-2xl font-semibold text-navy rtl:leading-[1.35]">
                {about.mission.title}
              </h2>
              <div aria-hidden="true" className="mt-4 h-0.5 w-12 bg-gold me-auto" />
              <p className="mt-5 max-w-[65ch] text-start text-[15px] leading-[1.65] text-ink/85 sm:text-pretty sm:text-base">
                {about.mission.body}
              </p>
            </div>

            <div className="rounded-[8px] border border-navy/10 bg-white p-8 text-start shadow-xs">
              <h2 className="font-serif text-2xl font-semibold text-navy rtl:leading-[1.35]">
                {about.vision.title}
              </h2>
              <div aria-hidden="true" className="mt-4 h-0.5 w-12 bg-gold me-auto" />
              <p className="mt-5 max-w-[65ch] text-start text-[15px] leading-[1.65] text-ink/85 sm:text-pretty sm:text-base">
                {about.vision.body}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="white">
        <Container>
          <SectionHeading
            eyebrow={tAbout("sectorsEyebrow")}
            title={tAbout("sectorsTitle")}
          />

          <div className="mt-8 space-y-8 text-start">
            {about.sectorGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold uppercase tracking-[0.12em] rtl:text-base rtl:tracking-normal text-gold-dark">
                  {group.title}
                </h3>
                <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
                  {group.items.map((sector) => {
                    const Icon = sectorIconMap[sector.icon];
                    const baseChipClass =
                      "inline-flex h-full w-full items-center gap-2 rounded-[8px] border border-navy/15 bg-ivory px-3 py-2.5 text-xs font-medium text-navy sm:w-auto sm:px-4 sm:text-sm";

                    return (
                      <li key={sector.label}>
                        {sector.href ? (
                          <Link
                            href={sector.href}
                            className={`${baseChipClass} transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-white hover:shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
                          >
                            <Icon
                              className="h-4 w-4 shrink-0 text-gold-dark"
                              aria-hidden="true"
                            />
                            <span>{sector.label}</span>
                          </Link>
                        ) : (
                          <span className={baseChipClass}>
                            <Icon
                              className="h-4 w-4 shrink-0 text-gold-dark"
                              aria-hidden="true"
                            />
                            <span>{sector.label}</span>
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CTA cta={home.closingCta} site={site} locale={typedLocale} />
    </main>
  );
}
