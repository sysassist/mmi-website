import { MessageCircle, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section, type SectionSurface } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { HomeContent, Locale, SiteConfig } from "@/types/content";

export interface CTAProps {
  cta: HomeContent["closingCta"];
  site: SiteConfig;
  locale: Locale;
  surface?: SectionSurface;
}

/** Closing call-to-action band with direct call and localized WhatsApp enquiry buttons. */
export async function CTA({
  cta,
  site,
  locale,
  surface = "ivory",
}: CTAProps) {
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const encodedGreeting = encodeURIComponent(tCommon("whatsappGreeting"));
  const whatsappUrl = `${site.contact.whatsappHref}?text=${encodedGreeting}`;

  return (
    <Section surface={surface} className="py-10 lg:py-14">
      <Container>
        <MotionReveal className="flex flex-col items-start justify-between gap-8 rounded-[8px] bg-navy p-8 sm:p-12 lg:flex-row lg:items-center">
          <SectionHeading
            eyebrow={cta.eyebrow}
            title={cta.title}
            subtitle={cta.subtitle}
            tone="dark"
          />

          <div className="flex shrink-0 flex-wrap gap-4">
            <Button asChild variant="secondary-light" size="lg">
              <a href={site.contact.phoneHref}>
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{cta.callLabel}</span>
              </a>
            </Button>
            <Button asChild variant="primary" size="lg">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{cta.whatsappLabel}</span>
              </a>
            </Button>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
