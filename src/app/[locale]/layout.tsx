import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import {
  IBM_Plex_Sans_Arabic,
  Inter,
  Playfair_Display,
} from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Chatbot } from "@/components/chat/Chatbot";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { routing } from "@/i18n/routing";
import { getSiteConfig } from "@/lib/content";
import { buildLocalBusinessJsonLd, getSiteUrl } from "@/lib/seo";
import type { Locale } from "@/types/content";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: "Mohamed Murad International (MMI) | Muscat, Oman",
      template: "%s | Mohamed Murad International (MMI)",
    },
    description:
      "Your trusted partner for Building Material, Hardware, Electrical, Safety & Tools, Oilfield, Kitchen Spare Parts & Products and IT Supplies in Oman since 1993.",
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const [messages, site, tCommon] = await Promise.all([
    getMessages(),
    getSiteConfig(typedLocale),
    getTranslations({ locale: typedLocale, namespace: "common" }),
  ]);
  const dir = typedLocale === "ar" ? "rtl" : "ltr";
  const jsonLd = buildLocalBusinessJsonLd(site, typedLocale);

  return (
    <html
      lang={typedLocale}
      dir={dir}
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${playfair.variable} ${ibmPlexArabic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-clip bg-white text-ink">
        <NextIntlClientProvider messages={messages}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-[8px] focus:bg-gold focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-navy focus:shadow-lg"
          >
            {tCommon("skipToContent")}
          </a>
          <Header site={site} />
          <div id="main-content" className="flex flex-1 flex-col">
            {children}
          </div>
          <Footer site={site} locale={typedLocale} />
          <WhatsAppFloat site={site} />
          <Chatbot site={site} locale={typedLocale} />
        </NextIntlClientProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
