import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/sections/ContactForm";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { PageBanner } from "@/components/sections/PageBanner";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { routing } from "@/i18n/routing";
import { getSiteConfig } from "@/lib/content";
import { buildLocalizedMetadata } from "@/lib/seo";
import type { Locale } from "@/types/content";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale: Locale = hasLocale(routing.locales, locale)
    ? (locale as Locale)
    : "en";
  const tContact = await getTranslations({
    locale: typedLocale,
    namespace: "contact",
  });

  return buildLocalizedMetadata({
    locale: typedLocale,
    path: "/contact",
    title: tContact("title"),
    description: tContact("subtitle"),
  });
}

async function ContactContent({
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

  const [site, tNav, tCommon, tContact] = await Promise.all([
    getSiteConfig(typedLocale),
    getTranslations({ locale: typedLocale, namespace: "nav" }),
    getTranslations({ locale: typedLocale, namespace: "common" }),
    getTranslations({ locale: typedLocale, namespace: "contact" }),
  ]);

  const coords = `${site.contact.mapCoordinates.lat},${site.contact.mapCoordinates.lng}`;
  const mapEmbedUrl = `https://www.google.com/maps?q=${coords}&ll=${coords}&iwloc=near&hl=${typedLocale}&z=16&output=embed`;
  const mapExternalUrl = `https://www.google.com/maps/search/?api=1&query=${coords}`;

  const turnstileSiteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || "";

  return (
    <main className="flex-1">
      <PageBanner
        eyebrow={tContact("eyebrow")}
        title={tContact("title")}
        subtitle={tContact("subtitle")}
        breadcrumbs={[
          { label: tCommon("breadcrumbHome"), href: "/" },
          { label: tNav("contact") },
        ]}
      />

      <Section surface="white" className="pt-10 lg:pt-14">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="rounded-[8px] border border-navy/10 bg-ivory/70 p-4 sm:p-8 lg:col-span-7">
              <h2 className="font-serif text-2xl font-semibold text-navy rtl:leading-[1.35]">
                {tContact("formTitle")}
              </h2>
              <p className="mt-2 max-w-[65ch] text-start text-[15px] leading-[1.65] text-ink/75 sm:text-pretty sm:text-sm">
                {tContact("formSubtitle")}
              </p>

              <div className="mt-6">
                <ContactForm
                  whatsappHref={site.contact.whatsappHref}
                  turnstileSiteKey={turnstileSiteKey}
                />
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="rounded-[8px] border border-navy/10 bg-navy p-6 text-start text-white sm:p-8">
                <h2 className="font-serif text-2xl font-semibold text-white rtl:leading-[1.35]">
                  {tContact("infoTitle")}
                </h2>
                <div aria-hidden="true" className="mt-4 h-0.5 w-12 bg-gold me-auto" />

                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-gold">
                        {tContact("addressTitle")}
                      </p>
                      <p className="mt-1 leading-relaxed text-white/85">
                        {site.contact.address}
                      </p>
                      <p className="mt-2 font-semibold text-gold">
                        {tContact("poBoxTitle")}
                      </p>
                      <p className="mt-0.5 leading-relaxed text-white/85">
                        {site.contact.poBox}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-gold">
                        {tContact("phoneTitle")}
                      </p>
                      <div className="mt-1">
                        <a
                          href={site.contact.phoneHref}
                          dir="ltr"
                          className="inline-flex min-h-[44px] items-center text-base font-semibold text-white transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        >
                          {site.contact.phoneDisplay}
                        </a>
                      </div>
                    </div>
                  </li>

                  {site.contact.email && site.contact.email !== "TBD" ? (
                    <li className="flex items-start gap-3">
                      <Mail
                        className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold text-gold">
                          {tContact("emailTitle")}
                        </p>
                        <div className="mt-1">
                          <a
                            href={`mailto:${site.contact.email}`}
                            dir="ltr"
                            className="inline-flex min-h-[44px] items-center text-base font-semibold text-white transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                          >
                            {site.contact.email}
                          </a>
                        </div>
                      </div>
                    </li>
                  ) : null}
                </ul>
              </div>

              <MapEmbed
                title={tContact("mapTitle")}
                address={site.contact.address}
                embedUrl={mapEmbedUrl}
                externalUrl={mapExternalUrl}
                loadLabel={tContact("loadMap")}
                openExternalLabel={tContact("openInGoogleMaps")}
              />
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}

export default function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<div className="flex-1 bg-white" />}>
      <ContactContent params={params} />
    </Suspense>
  );
}
