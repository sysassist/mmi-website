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
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={intro.eyebrow} title={intro.title} />
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/85 sm:text-lg">
              {intro.body}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1 xl:grid-cols-3">
            {intro.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[8px] border border-navy/10 bg-white p-6 text-start shadow-xs"
              >
                <p className="font-serif text-3xl font-semibold text-navy sm:text-4xl">
                  <CountUpValue value={stat.value} />
                </p>
                <p className="mt-2 text-sm font-medium text-gold-dark">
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
