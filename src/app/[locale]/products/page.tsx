import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CTA } from "@/components/sections/CTA";
import { PageBanner } from "@/components/sections/PageBanner";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Link } from "@/i18n/navigation";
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
          {site.catalogue.enabled && site.catalogue.url !== "TBD" ? (
            <div className="mb-8 flex justify-end">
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

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/products/${category.slug}`}
                className="group flex flex-col overflow-hidden rounded-[8px] border border-navy/10 bg-ivory/60 p-3 text-start shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-gold hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <div className="relative aspect-[400/486] w-full overflow-hidden rounded-[6px] bg-white">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-3 pt-4">
                  <p className="text-sm leading-relaxed text-ink/80">
                    {category.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                    <span>{tCommon("viewCategory")}</span>
                    <ArrowRight
                      className="h-4 w-4 text-gold-dark transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <CTA cta={home.closingCta} site={site} locale={typedLocale} />
    </main>
  );
}
