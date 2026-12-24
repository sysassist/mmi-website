import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CTA } from "@/components/sections/CTA";
import { PageBanner } from "@/components/sections/PageBanner";
import { ProductCard } from "@/components/sections/ProductCard";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { routing } from "@/i18n/routing";
import {
  getHomeContent,
  getProductCategories,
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
  const tProducts = await getTranslations({
    locale: typedLocale,
    namespace: "products",
  });

  return buildLocalizedMetadata({
    locale: typedLocale,
    path: "/products",
    title: tProducts("title"),
    description: tProducts("subtitle"),
  });
}

export default async function ProductsPage({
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

  const [site, home, categories, tNav, tCommon, tProducts] = await Promise.all([
    getSiteConfig(typedLocale),
    getHomeContent(typedLocale),
    getProductCategories(typedLocale),
    getTranslations({ locale: typedLocale, namespace: "nav" }),
    getTranslations({ locale: typedLocale, namespace: "common" }),
    getTranslations({ locale: typedLocale, namespace: "products" }),
  ]);

  return (
    <main className="flex-1">
      <PageBanner
        eyebrow={tProducts("eyebrow")}
        title={tProducts("title")}
        subtitle={tProducts("subtitle")}
        breadcrumbs={[
          { label: tCommon("breadcrumbHome"), href: "/" },
          { label: tNav("products") },
        ]}
      />

      <Section surface="white" className="pt-10 lg:pt-14">
        <Container>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 min-[1440px]:grid-cols-5">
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
        </Container>
      </Section>

      <CTA cta={home.closingCta} site={site} locale={typedLocale} />
    </main>
  );
}
