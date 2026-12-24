import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CTA } from "@/components/sections/CTA";
import { Hero } from "@/components/sections/Hero";
import { IntroStats } from "@/components/sections/IntroStats";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { ProductSlider } from "@/components/sections/ProductSlider";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhyChooseMMI } from "@/components/sections/WhyChooseMMI";
import { routing } from "@/i18n/routing";
import {
  getClients,
  getHomeContent,
  getIndustrialBrands,
  getItBrands,
  getProductCategories,
  getServices,
  getSiteConfig,
} from "@/lib/content";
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
  const home = await getHomeContent(typedLocale);

  return buildLocalizedMetadata({
    locale: typedLocale,
    path: "/",
    title: home.hero.headline,
    description: home.hero.subtext,
  });
}

export default async function LocaleHomePage({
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

  const [
    site,
    home,
    categories,
    services,
    industrialBrands,
    itBrands,
    clients,
  ] = await Promise.all([
    getSiteConfig(typedLocale),
    getHomeContent(typedLocale),
    getProductCategories(typedLocale),
    getServices(typedLocale),
    getIndustrialBrands(),
    getItBrands(),
    getClients(),
  ]);

  return (
    <main className="flex-1">
      <Hero hero={home.hero} />
      <IntroStats intro={home.intro} />
      <ProductSlider
        eyebrow={home.sections.products.eyebrow}
        title={home.sections.products.title}
        categories={categories}
        locale={typedLocale}
      />
      <ServicesGrid
        eyebrow={home.sections.services.eyebrow}
        title={home.sections.services.title}
        services={services}
        locale={typedLocale}
      />
      <WhyChooseMMI whyChoose={home.whyChoose} />
      <LogoMarquee
        id="trusted-brands"
        eyebrow={home.sections.brands.eyebrow}
        title={home.sections.brands.title}
        items={industrialBrands}
        surface="white"
        durationSeconds={40}
      />
      <LogoMarquee
        eyebrow={home.sections.itBrands.eyebrow}
        title={home.sections.itBrands.title}
        items={itBrands}
        surface="ivory"
        durationSeconds={36}
      />
      <LogoMarquee
        eyebrow={home.sections.clients.eyebrow}
        title={home.sections.clients.title}
        items={clients}
        surface="white"
        durationSeconds={30}
      />
      <CTA cta={home.closingCta} site={site} locale={typedLocale} />
    </main>
  );
}
