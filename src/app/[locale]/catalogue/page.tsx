import type { Metadata } from "next";
import Image from "next/image";
import {
  Award,
  Building2,
  Download,
  ExternalLink,
  MessageCircle,
  Package,
  Wrench,
} from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/sections/PageBanner";
import { ProductCard } from "@/components/sections/ProductCard";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getProductCategories, getSiteConfig } from "@/lib/content";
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
  const tCatalogue = await getTranslations({
    locale: typedLocale,
    namespace: "catalogue",
  });

  return buildLocalizedMetadata({
    locale: typedLocale,
    path: "/catalogue",
    title: tCatalogue("title"),
    description: tCatalogue("subtitle"),
  });
}

export default async function CataloguePage({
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

  const [site, categories, tNav, tCommon, tCatalogue] = await Promise.all([
    getSiteConfig(typedLocale),
    getProductCategories(typedLocale),
    getTranslations({ locale: typedLocale, namespace: "nav" }),
    getTranslations({ locale: typedLocale, namespace: "common" }),
    getTranslations({ locale: typedLocale, namespace: "catalogue" }),
  ]);

  const hasPdf = site.catalogue.enabled && site.catalogue.url !== "TBD";
  const whatsappUrl = `${site.contact.whatsappHref}?text=${encodeURIComponent(
    tCommon("whatsappGreeting"),
  )}`;

  const insideCards = [
    {
      icon: Building2,
      title: tCatalogue("insideAboutTitle"),
      description: tCatalogue("insideAboutDesc"),
      href: "/about",
    },
    {
      icon: Package,
      title: tCatalogue("insideProductsTitle"),
      description: tCatalogue("insideProductsDesc"),
      href: "/products",
    },
    {
      icon: Wrench,
      title: tCatalogue("insideServicesTitle"),
      description: tCatalogue("insideServicesDesc"),
      href: "/services",
    },
    {
      icon: Award,
      title: tCatalogue("insideBrandsTitle"),
      description: tCatalogue("insideBrandsDesc"),
      href: "/#trusted-brands",
    },
  ];

  const quotationSteps = [
    {
      number: "1",
      title: tCatalogue("step1Title"),
      description: tCatalogue("step1Desc"),
    },
    {
      number: "2",
      title: tCatalogue("step2Title"),
      description: tCatalogue("step2Desc"),
    },
    {
      number: "3",
      title: tCatalogue("step3Title"),
      description: tCatalogue("step3Desc"),
    },
  ];

  return (
    <main className="flex-1">
      <PageBanner
        eyebrow={tCatalogue("eyebrow")}
        title={tCatalogue("title")}
        subtitle={tCatalogue("subtitle")}
        breadcrumbs={[
          { label: tCommon("breadcrumbHome"), href: "/" },
          { label: tNav("catalogue") },
        ]}
      />

      <Section surface="white" className="pt-10 lg:pt-14">
        <Container>
          <div className="grid grid-cols-1 items-stretch gap-8 rounded-[12px] border border-navy/10 bg-ivory/60 p-6 sm:p-8 lg:grid-cols-12">
            <div className="flex min-h-[250px] flex-col items-center justify-center rounded-[8px] border border-navy/15 border-t-4 border-t-gold bg-white p-8 text-center shadow-xs lg:col-span-5">
              <Image
                src={site.logo.src}
                alt={site.logo.alt}
                width={180}
                height={66}
                className="h-14 w-auto object-contain sm:h-16"
              />
              <div className="mt-2.5 flex items-center justify-center gap-2.5">
                <span aria-hidden="true" className="h-px w-6 bg-gold/80 sm:w-8" />
                <p className="font-serif text-xs font-medium tracking-[0.12em] text-navy sm:text-sm">
                  {site.companyName}
                </p>
                <span aria-hidden="true" className="h-px w-6 bg-gold/80 sm:w-8" />
              </div>
              <div className="mt-5 inline-flex items-center rounded-full bg-navy px-4 py-1.5 text-xs font-semibold tracking-wide text-gold rtl:text-sm">
                {tCatalogue("coverLabel")}
              </div>
              <p className="mt-2 text-[11px] font-medium text-gold-dark rtl:text-xs">
                {site.certification}
              </p>
            </div>

            <div className="flex flex-col justify-center text-start lg:col-span-7">
              <h2 className="font-serif text-2xl font-semibold text-navy rtl:leading-[1.35] sm:text-3xl">
                {tCatalogue("cardTitle")}
              </h2>
              <p className="mt-3 max-w-[65ch] text-start text-[15px] leading-[1.65] text-ink/80 sm:text-pretty sm:text-base">
                {tCatalogue("cardDescription")}
              </p>
              <p className="mt-3 text-xs font-semibold text-gold-dark rtl:text-sm">
                {tCatalogue("comingSoon")}
              </p>

              {hasPdf ? (
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
                    <a href={site.catalogue.url} download>
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{site.catalogue.label}</span>
                    </a>
                  </Button>
                  <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                    <a href={site.catalogue.url}>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{tCatalogue("viewPdf")}</span>
                    </a>
                  </Button>
                </div>
              ) : null}
            </div>
          </div>

          <div className="mt-14">
            <SectionHeading
              eyebrow={tCatalogue("whatsInsideEyebrow")}
              title={tCatalogue("whatsInsideTitle")}
            />

            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {insideCards.map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.href}
                    href={card.href}
                    className="group flex h-full flex-col rounded-[8px] border border-navy/10 bg-white p-4 text-start shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-gold hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-6"
                  >
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] bg-navy text-gold sm:h-11 sm:w-11">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-serif text-base font-semibold text-navy rtl:leading-[1.35] sm:mt-4 sm:text-lg">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-start text-xs leading-[1.65] text-ink/75 sm:mt-2 sm:text-pretty sm:text-sm">
                      {card.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-14">
            <SectionHeading
              eyebrow={tNav("products")}
              title={tCatalogue("categoriesTitle")}
            />

            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 min-[1440px]:grid-cols-5">
              {categories.map((category) => (
                <ProductCard
                  key={category.slug}
                  category={category}
                  viewProductsLabel={tCommon("viewProducts")}
                  sizes="(max-width: 768px) 50vw, (max-width: 1440px) 33vw, 20vw"
                  hideDescriptionOnMobile
                />
              ))}
            </div>
          </div>

          <div className="mt-14">
            <SectionHeading
              eyebrow={tCatalogue("quotationEyebrow")}
              title={tCatalogue("quotationTitle")}
            />

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {quotationSteps.map((step) => (
                <div
                  key={step.number}
                  className="flex h-full flex-col rounded-[8px] border border-navy/10 bg-ivory/60 p-6 text-start"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy font-sans text-sm font-semibold text-gold">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-navy rtl:leading-[1.35]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-start text-[15px] leading-[1.65] text-ink/80 sm:text-pretty sm:text-sm">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[8px] bg-navy px-6 py-5 text-white sm:flex-row sm:items-center sm:px-8">
            <p className="font-serif text-lg font-semibold text-white">
              {tCatalogue("interested")}
            </p>
            <Button asChild variant="primary">
              <a href={whatsappUrl}>
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tCommon("enquireOnWhatsapp")}</span>
              </a>
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
