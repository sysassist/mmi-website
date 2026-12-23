import type { Metadata } from "next";
import { Award, Download } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CTA } from "@/components/sections/CTA";
import { PageBanner } from "@/components/sections/PageBanner";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { routing } from "@/i18n/routing";
import { getAboutContent, getHomeContent, getSiteConfig } from "@/lib/content";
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

      <Section surface="white">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 text-start lg:col-span-8">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-ink/85 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}

              {site.catalogue.enabled && site.catalogue.url !== "TBD" ? (
                <div className="pt-4">
                  <Button asChild variant="secondary">
                    <a
                      href={site.catalogue.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{site.catalogue.label}</span>
                    </a>
                  </Button>
                </div>
              ) : null}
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
              <p className="mt-5 text-base leading-relaxed text-ink/85">
                {about.mission.body}
              </p>
            </div>

            <div className="rounded-[8px] border border-navy/10 bg-white p-8 text-start shadow-xs">
              <h2 className="font-serif text-2xl font-semibold text-navy rtl:leading-[1.35]">
                {about.vision.title}
              </h2>
              <div aria-hidden="true" className="mt-4 h-0.5 w-12 bg-gold me-auto" />
              <p className="mt-5 text-base leading-relaxed text-ink/85">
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

          <ul className="mt-8 flex flex-wrap gap-3">
            {about.sectors.map((sector) => (
              <li
                key={sector}
                className="rounded-[8px] border border-navy/15 bg-ivory px-4 py-2.5 text-sm font-medium text-navy"
              >
                {sector}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CTA cta={home.closingCta} site={site} locale={typedLocale} />
    </main>
  );
}
