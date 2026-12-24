import { Award, Calendar, Layers, PhoneCall } from "lucide-react";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { HomeContent } from "@/types/content";

export interface WhyChooseMMIProps {
  whyChoose: HomeContent["whyChoose"];
}

const iconMap = {
  calendar: Calendar,
  award: Award,
  layers: Layers,
  "phone-call": PhoneCall,
} as const;

/** Four-card "Why Choose MMI" section placed between Services and Trusted Brands. */
export function WhyChooseMMI({ whyChoose }: WhyChooseMMIProps) {
  return (
    <Section surface="ivory">
      <Container>
        <SectionHeading eyebrow={whyChoose.eyebrow} title={whyChoose.title} />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-4">
          {whyChoose.items.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <MotionReveal key={item.title} delay={index * 0.05}>
                <div className="flex h-full flex-col rounded-[8px] border border-navy/10 bg-white p-4 text-start shadow-xs transition-transform duration-300 ease-out hover:-translate-y-1 sm:p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-navy text-gold sm:h-12 sm:w-12">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3.5 font-serif text-base font-semibold text-navy rtl:leading-[1.35] sm:mt-5 sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-start text-xs leading-[1.65] text-ink/80 sm:mt-2.5 sm:text-pretty sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
