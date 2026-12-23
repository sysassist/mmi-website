"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";
import type { Locale, ProductCategory } from "@/types/content";

export interface ProductSliderProps {
  eyebrow: string;
  title: string;
  categories: ProductCategory[];
  locale: Locale;
}

/** Embla product category slider showing full uncropped category cards. */
export function ProductSlider({
  eyebrow,
  title,
  categories,
  locale,
}: ProductSliderProps) {
  const prefersReducedMotion = useReducedMotion();
  const tCommon = useTranslations("common");
  const [isPaused, setIsPaused] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
    direction: locale === "ar" ? "rtl" : "ltr",
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onPointerDown = () => setIsPaused(true);
    const onPointerUp = () => setIsPaused(false);
    emblaApi.on("pointerDown", onPointerDown);
    emblaApi.on("pointerUp", onPointerUp);
    return () => {
      emblaApi.off("pointerDown", onPointerDown);
      emblaApi.off("pointerUp", onPointerUp);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 4200);
    return () => window.clearInterval(timer);
  }, [emblaApi, prefersReducedMotion, isPaused]);

  return (
    <Section surface="white">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={eyebrow} title={title} />

          <div className="flex items-center gap-2 self-start sm:self-end">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label={tCommon("previousSlide")}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-navy/20 bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label={tCommon("nextSlide")}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-navy/20 bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="mt-10 overflow-hidden"
          ref={emblaRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div className="-ms-4 flex">
            {categories.map((category) => (
              <div
                key={category.slug}
                className="min-w-0 shrink-0 grow-0 basis-[83%] ps-4 md:basis-1/2 lg:basis-1/4"
              >
                <Link
                  href={`/products/${category.slug}`}
                  className="group block overflow-hidden rounded-[8px] border border-navy/10 bg-ivory/60 p-2 shadow-xs transition-transform duration-300 ease-out hover:-translate-y-1 hover:border-gold hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <div className="relative aspect-[400/486] w-full overflow-hidden rounded-[6px] bg-white">
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      sizes="(max-width: 768px) 83vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
