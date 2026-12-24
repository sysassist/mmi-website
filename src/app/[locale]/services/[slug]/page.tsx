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

      {service.slug === "it-services" ? (
        <nav
          aria-label={service.title}
          className="sticky top-16 z-30 hidden border-b border-navy/10 bg-white/95 backdrop-blur-sm sm:top-[68px] md:block"
        >
          <Container>
            <div className="flex items-center gap-2 overflow-x-auto py-2.5">
              {[
                { href: "#camera", label: tServices("navCamera") },
                { href: "#networking", label: tServices("navNetworking") },
                { href: "#video-conferencing", label: tServices("navVideo") },
                { href: "#vision-mission", label: tServices("navVision") },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-[36px] shrink-0 items-center whitespace-nowrap rounded-full border border-navy/15 bg-ivory/70 px-3.5 py-1.5 text-xs font-medium text-navy transition-colors hover:border-gold hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </Container>
        </nav>
      ) : null}

      {hasDetailBlocks ? (
        <>
          {(service.intro?.length || service.checklist) ? (
            <Section surface="white" className="py-10 lg:py-14">
              <Container>
                {service.intro?.length ? (
                  <div className="max-w-[65ch] space-y-4 text-start text-[15px] leading-[1.65] text-ink/85 sm:text-pretty sm:text-lg">
                    {service.intro.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                ) : null}

                {service.checklist ? (
                  <div className={cn("text-start", service.intro?.length && "mt-8")}>
                    <h2 className="font-serif text-xl font-semibold text-navy rtl:leading-[1.35] sm:text-2xl">
                      {service.checklist.title}
                    </h2>
                    <div aria-hidden="true" className="mt-3 h-0.5 w-10 bg-gold me-auto" />

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {service.checklist.items.map((item) => (
                        <li
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-ivory/80 px-3.5 py-1.5 text-xs font-medium text-navy sm:text-sm"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-gold-dark"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </Container>
            </Section>
          ) : null}

          {service.detailBlocks?.map((block, blockIdx) => {
            const hasSideImage = block.image?.placement === "side";
            const hasTopImage = block.image?.placement === "top";
            const hasItemCards = Boolean(
              block.subGroups?.some((sub) => sub.items.some((item) => item.image)),
            );
            const hasTwoSubGroups = (block.subGroups?.length ?? 0) === 2 && !hasItemCards;

            const sectionId =
              service.slug === "it-services"
                ? blockIdx === 0
                  ? "camera"
                  : blockIdx === 1
                    ? "networking"
                    : blockIdx === 2
                      ? "video-conferencing"
                      : undefined
                : undefined;

            const surface =
              service.intro?.length || service.checklist
                ? blockIdx % 2 === 0
                  ? "ivory"
                  : "white"
                : blockIdx % 2 === 0
                  ? "white"
                  : "ivory";

            return (
              <Section
                key={block.title}
                id={sectionId}
                surface={surface}
                className="scroll-mt-36 py-10 lg:py-14"
              >
                <Container>
                  <div className="text-start">
                    {hasTopImage && block.image ? (
                      <div className="mb-6">
                        <Image
                          src={block.image.src}
                          alt={block.image.alt}
                          width={block.image.width}
                          height={block.image.height}
                          sizes="(max-width: 1024px) 100vw, 960px"
                          className="h-auto w-full max-w-[960px] rounded-[8px] object-cover"
                        />
                      </div>
                    ) : null}

                    <div
                      className={cn(
                        hasSideImage &&
                          "flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-8",
                      )}
                    >
                      {hasSideImage && block.image ? (
                        <div className="order-first lg:order-last lg:col-span-5 lg:flex lg:justify-end">
                          <Image
                            src={block.image.src}
                            alt={block.image.alt}
                            width={block.image.width}
                            height={block.image.height}
                            sizes="(max-width: 1024px) 100vw, 420px"
                            className="h-auto w-full max-w-[420px] rounded-[8px] object-cover"
                          />
                        </div>
                      ) : null}

                      <div className={cn(hasSideImage && "lg:col-span-7")}>
                        <h2 className="font-serif text-xl font-semibold text-navy rtl:leading-[1.35] sm:text-2xl">
                          {block.title}
                        </h2>
                        <div
                          aria-hidden="true"
                          className="mt-3 h-0.5 w-10 bg-gold me-auto"
                        />

                        <div className="mt-4 max-w-[65ch] space-y-3 text-start text-[15px] leading-[1.65] text-ink/85 sm:text-pretty sm:text-base">
                          {block.paragraphs.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    </div>

                    {block.subGroups?.length ? (
                      hasItemCards ? (
                        <div className="mt-8 space-y-6">
                          {block.subGroups.map((sub, subIdx) => (
                            <div key={sub.title ?? subIdx}>
                              {sub.title ? (
                                <h3 className="mb-4 text-sm font-semibold text-navy sm:text-base">
                                  {sub.title}
                                </h3>
                              ) : null}
                              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                                {sub.items.map((item, itemIdx) => (
                                  <div
                                    key={itemIdx}
                                    className="flex h-full flex-col overflow-hidden rounded-[8px] border border-navy/10 bg-ivory/50 text-start shadow-xs"
                                  >
                                    {item.image ? (
                                      <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                                        <Image
                                          src={item.image.src}
                                          alt={item.image.alt}
                                          width={item.image.width}
                                          height={item.image.height}
                                          sizes="(max-width: 768px) 100vw, 33vw"
                                          className="h-full w-full object-cover"
                                        />
                                      </div>
                                    ) : null}
                                    <div className="flex flex-1 flex-col p-5">
                                      {item.label ? (
                                        <h3 className="font-serif text-lg font-semibold text-navy rtl:leading-[1.35]">
                                          {item.label.replace(/:$/, "")}
                                        </h3>
                                      ) : null}
                                      <p className="mt-2 text-start text-[15px] leading-[1.65] text-ink/80 sm:text-pretty sm:text-sm">
                                        {item.text}
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div
                          className={cn(
                            "mt-8",
                            hasTwoSubGroups
                              ? "grid grid-cols-1 gap-8 md:grid-cols-2"
                              : "space-y-6",
                          )}
                        >
                          {block.subGroups.map((sub, subIdx) => (
                            <div key={sub.title ?? subIdx}>
                              {sub.title ? (
                                <h3 className="text-sm font-semibold text-navy sm:text-base">
                                  {sub.title}
                                </h3>
                              ) : null}
                              <ul
                                className={cn(
                                  "space-y-2.5",
                                  sub.title ? "mt-3" : "mt-1",
                                )}
                              >
                                {sub.items.map((item, itemIdx) => (
                                  <li
                                    key={itemIdx}
                                    className="flex items-start gap-2.5 text-[15px] leading-[1.65] text-ink/85 sm:text-base"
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
                      )
                    ) : null}
                  </div>
                </Container>
              </Section>
            );
          })}

          <Section
            id={service.slug === "it-services" ? "vision-mission" : undefined}
            surface={
              (service.detailBlocks?.length ?? 0) % 2 ===
              (service.intro?.length || service.checklist ? 0 : 1)
                ? "ivory"
                : "white"
            }
            className="scroll-mt-36 py-10 lg:py-14"
          >
            <Container>
              {service.statementCards?.length ? (
                <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {service.statementCards.map((card) => (
                    <div
                      key={card.title}
                      className="rounded-[8px] border border-navy/10 bg-ivory/40 p-6 text-start shadow-xs"
                    >
                      <h2 className="font-serif text-xl font-semibold text-navy rtl:leading-[1.35]">
                        {card.title}
                      </h2>
                      <div aria-hidden="true" className="mt-3 h-0.5 w-10 bg-gold me-auto" />
                      <p className="mt-4 max-w-[65ch] text-start text-[15px] leading-[1.65] text-ink/85 sm:text-pretty sm:text-base">
                        {card.body}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="flex flex-col items-start justify-between gap-4 rounded-[8px] bg-navy px-6 py-5 text-white sm:flex-row sm:items-center sm:px-8">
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
        </>
      ) : (
        <Section surface="white" className="pt-10 lg:pt-14">
          <Container>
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
                          "flex items-start gap-3 text-[15px] leading-[1.65] text-ink/85 sm:text-base",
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
      )}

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
