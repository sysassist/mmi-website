import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { HomeContent } from "@/types/content";

export interface HeroProps {
  hero: HomeContent["hero"];
}

/** Split industrial-luxury hero: navy editorial panel paired with full-bleed materials photo. */
export function Hero({ hero }: HeroProps) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-4 py-14 sm:px-8 lg:px-14 lg:py-24 xl:px-20">
          <div className="max-w-xl text-start">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] rtl:text-sm rtl:tracking-normal text-gold">
              {hero.eyebrow}
            </p>

            <h1 className="mt-4 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-balance rtl:leading-[1.35] rtl:tracking-normal text-white sm:text-5xl">
              {hero.headline}
            </h1>

            <div aria-hidden="true" className="mt-6 h-0.5 w-16 bg-gold me-auto" />

            <p className="mt-6 text-base leading-relaxed text-white/85 sm:text-lg">
              {hero.subtext}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild variant="primary" size="lg">
                <Link href={hero.primaryCta.href}>{hero.primaryCta.label}</Link>
              </Button>
              <Button asChild variant="secondary-light" size="lg">
                <Link href={hero.secondaryCta.href}>
                  {hero.secondaryCta.label}
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="relative min-h-[300px] sm:min-h-[420px] lg:min-h-[580px]">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            priority
            quality={95}
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-left-bottom"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-navy-deep/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-navy/25 lg:to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
