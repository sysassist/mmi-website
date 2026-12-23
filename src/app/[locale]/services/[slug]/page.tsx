import type { Metadata } from "next";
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
import { getServiceBySlug, getServices, getSiteConfig } from "@/lib/content";
import { buildLocalizedMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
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
  const service = await getServiceBySlug(slug, typedLocale);

  if (!service) {
    return {};
  }

  return buildLocalizedMetadata({
    locale: typedLocale,
    path: `/services/${service.slug}`,
    title: service.title,
    description: service.summary,
  });
}

export async function generateStaticParams() {
  const services = await getServices("en");
  return routing.locales.flatMap((locale) =>
    services.map((service) => ({
      locale,
      slug: service.slug,
    })),
  );
}

export default async function ServiceDetailPage({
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

  const [site, service, allServices, tNav, tCommon, tServices] =
    await Promise.all([
      getSiteConfig(typedLocale),
      getServiceBySlug(slug, typedLocale),
      getServices(typedLocale),
      getTranslations({ locale: typedLocale, namespace: "nav" }),
      getTranslations({ locale: typedLocale, namespace: "common" }),
      getTranslations({ locale: typedLocale, namespace: "services" }),
    ]);

  if (!service) {
    notFound();
  }

  const hasDetailBlocks = Boolean(service.detailBlocks?.length);
  const isSingleGroup = service.scopeGroups.length === 1;
  const otherServices = allServices.filter((s) => s.slug !== service.slug);
  const whatsappText = encodeURIComponent(
    tServices("whatsappServiceMessage", { service: service.title }),
  );
  const whatsappUrl = `${site.contact.whatsappHref}?text=${whatsappText}`;

  return (
    <main className="flex-1">
      <PageBanner
        eyebrow={tServices("eyebrow")}
        title={service.title}
        subtitle={service.summary}
        breadcrumbs={[
          { label: tCommon("breadcrumbHome"), href: "/" },
          { label: tNav("services"), href: "/services" },
          { label: service.title },
        ]}
      />

      <Section surface="white" className="pt-10 lg:pt-14">
        <Container>
          {service.intro?.length ? (
            <div className="max-w-4xl space-y-4 text-start text-base leading-relaxed text-ink/85 sm:text-lg">
              {service.intro.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          ) : null}

          {service.checklist ? (
            <div className={cn("text-start", service.intro?.length && "mt-10")}>
              <h2 className="font-serif text-xl font-semibold text-navy rtl:leading-[1.35] sm:text-2xl">
                {service.checklist.title}
              </h2>
              <div aria-hidden="true" className="mt-3 h-0.5 w-10 bg-gold me-auto" />

              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {service.checklist.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-[8px] border border-navy/10 bg-ivory/70 px-4 py-3 text-sm font-medium text-navy"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {hasDetailBlocks ? (
            <div
              className={cn(
                "space-y-10",
                (service.intro?.length || service.checklist) && "mt-12",
              )}
            >
              {service.detailBlocks?.map((block) => (
                <div
                  key={block.title}
                  className="rounded-[8px] border border-navy/10 bg-ivory/60 p-6 text-start sm:p-8"
                >
                  <h2 className="font-serif text-xl font-semibold text-navy rtl:leading-[1.35] sm:text-2xl">
                    {block.title}
                  </h2>
                  <div aria-hidden="true" className="mt-3 h-0.5 w-10 bg-gold me-auto" />

                  <div className="mt-4 max-w-4xl space-y-3 text-sm leading-relaxed text-ink/85 sm:text-base">
                    {block.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>

                  {block.subGroups?.length ? (
                    <div className="mt-6 space-y-6">
                      {block.subGroups.map((sub, subIdx) => (
                        <div key={sub.title ?? subIdx}>
                          {sub.title ? (
                            <h3 className="text-sm font-semibold text-navy sm:text-base">
                              {sub.title}
                            </h3>
                          ) : null}
                          <ul
                            className={cn(
                              "divide-y divide-navy/10",
                              sub.title ? "mt-2" : "mt-1",
                            )}
                          >
                            {sub.items.map((item, itemIdx) => (
                              <li
                                key={itemIdx}
                                className="flex items-start gap-3 py-3 text-sm leading-relaxed text-ink/85 sm:text-base"
                              >
                                <CheckCircle2
                                  className="mt-1 h-4 w-4 shrink-0 text-gold-dark"
                                  aria-hidden="true"
                                />
                                <span>
                                  {item.label ? (
                                    <strong className="font-semibold text-navy">
                                      {item.label}{" "}
                                    </strong>
                                  ) : null}
                                  {item.text}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          ) : (
            <div
              className={cn(
                "grid grid-cols-1 gap-6",
                !isSingleGroup && "md:grid-cols-2",
              )}
            >
              {service.scopeGroups.map((group) => (
                <div
                  key={group.title}
                  className={cn(
                    "text-start",
                    !isSingleGroup &&
                      "rounded-[8px] border border-navy/10 bg-ivory/70 p-6 sm:p-8",
                  )}
                >
                  <h2 className="font-serif text-xl font-semibold text-navy rtl:leading-[1.35] sm:text-2xl">
                    {group.title}
                  </h2>
                  <div aria-hidden="true" className="mt-3 h-0.5 w-10 bg-gold me-auto" />

                  <ul
                    className={cn(
                      "mt-5",
                      isSingleGroup
                        ? "grid grid-cols-1 md:grid-cols-2 md:gap-x-10"
                        : "space-y-3",
                    )}
                  >
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className={cn(
                          "flex items-start gap-3 text-sm leading-relaxed text-ink/85 sm:text-base",
                          isSingleGroup && "border-b border-navy/10 py-3.5",
                        )}
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-gold-dark"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {service.statementCards?.length ? (
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {service.statementCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-[8px] border border-navy/10 bg-white p-6 text-start shadow-xs"
                >
                  <h2 className="font-serif text-xl font-semibold text-navy rtl:leading-[1.35]">
                    {card.title}
                  </h2>
                  <div aria-hidden="true" className="mt-3 h-0.5 w-10 bg-gold me-auto" />
                  <p className="mt-4 text-sm leading-relaxed text-ink/85 sm:text-base">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[8px] bg-navy px-6 py-5 text-white sm:flex-row sm:items-center sm:px-8">
            <p className="font-serif text-lg font-semibold text-white">
              {tServices("interestedInService")}
            </p>
            <Button asChild variant="primary">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tCommon("enquireOnWhatsapp")}</span>
              </a>
            </Button>
          </div>
        </Container>
      </Section>

      <Section surface="ivory">
        <Container>
          <SectionHeading
            eyebrow={tServices("eyebrow")}
            title={tServices("otherServices")}
          />

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group flex items-center justify-between gap-4 rounded-[8px] border border-navy/10 bg-white p-5 text-start shadow-xs transition-all hover:border-gold hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <div>
                  <h3 className="font-serif text-base font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-ink/70 rtl:text-sm">
                    {item.summary}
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
