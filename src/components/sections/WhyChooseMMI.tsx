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

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.items.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <MotionReveal key={item.title} delay={index * 0.05}>
                <div className="flex h-full flex-col rounded-[8px] border border-navy/10 bg-white p-6 text-start shadow-xs transition-transform duration-300 ease-out hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-[8px] bg-navy text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-navy rtl:leading-[1.35]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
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
