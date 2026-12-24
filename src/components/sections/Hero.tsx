import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { HomeContent } from "@/types/content";

export interface HeroProps {
  hero: HomeContent["hero"];
}

/** Split industrial-luxury hero: navy editorial panel paired with uncropped materials image on desktop. */
export function Hero({ hero }: HeroProps) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:min-h-[470px] lg:grid-cols-[42%_58%]">
        <div className="flex flex-col justify-center px-4 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-10 xl:px-16">
          <div className="max-w-xl text-start">
            <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.2em] rtl:text-sm rtl:tracking-normal text-gold">
              {hero.eyebrow}
            </p>

            <h1
              style={{ animationDelay: "90ms" }}
              className="animate-fade-up mt-4 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-balance rtl:leading-[1.35] rtl:tracking-normal text-white sm:text-5xl"
            >
              {hero.headline}
            </h1>

            <div
              aria-hidden="true"
              style={{ animationDelay: "140ms" }}
              className="animate-fade-up mt-6 h-0.5 w-16 bg-gold me-auto"
            />

            <p
              style={{ animationDelay: "180ms" }}
              className="animate-fade-up mt-6 max-w-[65ch] text-start text-[15px] leading-[1.65] text-white/85 sm:text-pretty sm:text-lg"
            >
              {hero.subtext}
            </p>

            <div
              style={{ animationDelay: "270ms" }}
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
            >
              <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
                <Link href={hero.primaryCta.href}>{hero.primaryCta.label}</Link>
              </Button>
              <Button asChild variant="secondary-light" size="lg" className="w-full sm:w-auto">
                <Link href={hero.secondaryCta.href}>
                  {hero.secondaryCta.label}
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="relative min-h-[300px] sm:min-h-[420px] lg:flex lg:min-h-[470px] lg:items-center lg:justify-center lg:bg-white lg:p-4">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            priority
            quality={95}
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center lg:object-contain lg:p-4"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-navy-deep/40 via-transparent to-transparent lg:hidden"
          />
        </div>
      </div>
    </section>
  );
}
