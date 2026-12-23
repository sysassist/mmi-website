import type { CSSProperties } from "react";
import { Container } from "@/components/ui/container";
import { LogoCard } from "@/components/ui/logo-card";
import { Section, type SectionSurface } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export interface LogoItem {
  id: string;
  name: string;
  logo: string;
}

export interface LogoMarqueeProps {
  eyebrow: string;
  title: string;
  items: LogoItem[];
  surface?: SectionSurface;
  durationSeconds?: number;
}

/** Smooth infinite logo marquee on white cards with hover-pause and reduced-motion support. */
export function LogoMarquee({
  eyebrow,
  title,
  items,
  surface = "white",
  durationSeconds = 36,
}: LogoMarqueeProps) {
  const marqueeStyle = {
    "--marquee-duration": `${durationSeconds}s`,
  } as CSSProperties;

  return (
    <Section surface={surface} className="overflow-hidden">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} align="center" />
      </Container>

      <div className="group relative mt-10 w-full overflow-hidden">
        <div
          style={marqueeStyle}
          className="animate-marquee flex w-max items-center gap-5 px-2.5 group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center"
        >
          {items.map((item) => (
            <LogoCard key={item.id} name={item.name} logo={item.logo} />
          ))}
          {items.map((item) => (
            <LogoCard
              key={`${item.id}-dup`}
              name={item.name}
              logo={item.logo}
              className="motion-reduce:hidden"
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
