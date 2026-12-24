import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/sections/PageBanner";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  getProductCategories,
  getProductCategoryBySlug,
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
  const category = await getProductCategoryBySlug(slug, typedLocale);

  if (!category) {
    return {};
  }

  return buildLocalizedMetadata({
    locale: typedLocale,
    path: `/products/${category.slug}`,
    title: category.title,
    description: category.description,
  });
}

export async function generateStaticParams() {
  const categories = await getProductCategories("en");
  return routing.locales.flatMap((locale) =>
    categories.map((category) => ({
      locale,
      slug: category.slug,
    })),
  );
}

export default async function ProductDetailPage({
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

  const [site, category, allCategories, tNav, tCommon, tProducts] =
    await Promise.all([
      getSiteConfig(typedLocale),
      getProductCategoryBySlug(slug, typedLocale),
      getProductCategories(typedLocale),
      getTranslations({ locale: typedLocale, namespace: "nav" }),
      getTranslations({ locale: typedLocale, namespace: "common" }),
      getTranslations({ locale: typedLocale, namespace: "products" }),
    ]);

  if (!category) {
    notFound();
  }

  const otherCategories = allCategories.filter((c) => c.slug !== category.slug);
  const whatsappText = encodeURIComponent(
    tProducts("whatsappCategoryMessage", { category: category.title }),
  );
  const whatsappUrl = `${site.contact.whatsappHref}?text=${whatsappText}`;

  return (
    <main className="flex-1">
      <PageBanner
        eyebrow={tProducts("eyebrow")}
        title={category.title}
        breadcrumbs={[
          { label: tCommon("breadcrumbHome"), href: "/" },
          { label: tNav("products"), href: "/products" },
          { label: category.title },
        ]}
      />

      <Section surface="white" className="pt-10 lg:pt-14">
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="overflow-hidden rounded-[12px] border border-navy/10 bg-white p-6 shadow-xs lg:col-span-5">
              <div className="relative aspect-square w-full bg-white">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            <div className="text-start lg:col-span-7">
              <h2 className="font-serif text-2xl font-semibold text-navy rtl:leading-[1.35]">
                {tProducts("overviewTitle")}
              </h2>
              <div aria-hidden="true" className="mt-3 h-0.5 w-12 bg-gold me-auto" />

              <p className="mt-4 max-w-[65ch] text-start text-[15px] leading-[1.65] text-ink/85 sm:text-pretty sm:text-lg">
                {category.overview}
              </p>

              <p className="mt-6 font-serif text-lg font-semibold text-navy">
                {tProducts("interestedInProduct")}
              </p>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{tCommon("enquireOnWhatsapp")}</span>
                  </a>
                </Button>
                <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                  <Link href="/products">{tCommon("viewAllProducts")}</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-12 text-start">
            <h2 className="font-serif text-2xl font-semibold text-navy rtl:leading-[1.35] sm:text-3xl">
              {tProducts("itemsTitle")}
            </h2>
            <div aria-hidden="true" className="mt-3 h-0.5 w-12 bg-gold me-auto" />

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {category.keyItems.map((item) => (
                <div
                  key={item.title}
                  className="flex h-full flex-col rounded-[8px] border border-navy/10 bg-ivory/60 p-5 text-start"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-gold-dark"
                      aria-hidden="true"
                    />
                    <h3 className="font-semibold text-navy">{item.title}</h3>
                  </div>
                  <p className="mt-2 text-start text-[15px] leading-[1.65] text-ink/80 sm:text-pretty sm:text-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="ivory">
        <Container>
          <SectionHeading
            eyebrow={tProducts("eyebrow")}
            title={tProducts("otherCategories")}
          />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="group flex items-center justify-between gap-4 rounded-[8px] border border-navy/10 bg-white p-4 text-start shadow-xs transition-all hover:border-gold hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <div>
                  <h3 className="font-serif text-base font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-ink/70 rtl:text-sm">
                    {item.description}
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
    </main>
  );
}
