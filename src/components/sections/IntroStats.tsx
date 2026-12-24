import { CountUpValue } from "@/components/sections/CountUpValue";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { HomeContent } from "@/types/content";

export interface IntroStatsProps {
  intro: HomeContent["intro"];
}

/** Corporate overview and key figures on an ivory surface. */
export function IntroStats({ intro }: IntroStatsProps) {
  return (
    <Section surface="ivory">
      <Container>
        <MotionReveal className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 text-start">
            <SectionHeading eyebrow={intro.eyebrow} title={intro.title} />
            <p className="mt-6 max-w-[65ch] text-start text-[15px] leading-[1.65] text-ink/85 sm:text-pretty sm:text-lg">
              {intro.body}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:col-span-5 lg:grid-cols-1 xl:grid-cols-3">
            {intro.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[8px] border border-navy/10 bg-white p-3 text-start shadow-xs sm:p-6"
              >
                <p className="font-sans text-xl font-semibold text-navy sm:text-4xl">
                  <CountUpValue value={stat.value} />
                </p>
                <p className="mt-1 text-xs font-medium leading-snug text-gold-dark sm:mt-2 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
