import type { Metadata } from "next";
import type { Locale, SiteConfig } from "@/types/content";

const DEFAULT_LOCAL_URL = "http://localhost:3000";

/** Resolve the canonical site URL from NEXT_PUBLIC_SITE_URL without trailing slash. */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_LOCAL_URL;
  return raw.replace(/\/+$/, "");
}

export const SEO_KEYWORDS: Record<Locale, string[]> = {
  en: [
    "building materials supplier Muscat",
    "oilfield supplies Oman",
    "hardware supplier Ruwi",
    "CCTV installation Muscat",
    "Mohamed Murad International",
    "MMI Oman",
  ],
  ar: [
    "مورد مواد بناء مسقط",
    "مستلزمات حقول النفط عُمان",
    "مورد أدوات روي",
    "تركيب كاميرات مراقبة مسقط",
    "Mohamed Murad International",
    "MMI عُمان",
  ],
};

export interface LocalizedMetadataInput {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  ogImage?: string;
}

/** Build localized page metadata with canonical URL, hreflang alternates, and Open Graph. */
export function buildLocalizedMetadata({
  locale,
  path,
  title,
  description,
  ogImage = "/assets/og/mmi-og.png",
}: LocalizedMetadataInput): Metadata {
  const normalizedPath = path === "/" ? "" : path;
  const enPath = `/en${normalizedPath}`;
  const arPath = `/ar${normalizedPath}`;
  const canonicalPath = locale === "ar" ? arPath : enPath;

  return {
    title,
    description,
    keywords: SEO_KEYWORDS[locale],
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: enPath,
        ar: arPath,
        "x-default": enPath,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: "Mohamed Murad International (MMI)",
      locale: locale === "ar" ? "ar_OM" : "en_OM",
      alternateLocale: locale === "ar" ? ["en_OM"] : ["ar_OM"],
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

/** Build LocalBusiness JSON-LD without TBD fields such as unconfirmed email. */
export function buildLocalBusinessJsonLd(site: SiteConfig, locale: Locale) {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${site.companyName} (${site.shortName})`,
    description: site.tagline,
    url: `${siteUrl}/${locale}`,
    telephone: site.contact.phoneDisplay,
    ...(site.contact.email && site.contact.email !== "TBD"
      ? { email: site.contact.email }
      : {}),
    foundingDate: String(site.establishedYear),
    image: `${siteUrl}/assets/og/mmi-og.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop 761, Honda Road Area, Ruwi",
      addressLocality: "Muscat",
      addressCountry: "OM",
    },
  };
}
