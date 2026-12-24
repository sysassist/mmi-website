"use client";

import { useCallback, useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { ProductCard } from "@/components/sections/ProductCard";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale, ProductCategory } from "@/types/content";

export interface ProductSliderProps {
  eyebrow: string;
  title: string;
  categories: ProductCategory[];
  locale: Locale;
}

/** Embla product category slider using the shared ProductCard. */
export function ProductSlider({
  eyebrow,
  title,
  categories,
  locale,
}: ProductSliderProps) {
  const prefersReducedMotion = useReducedMotion();
  const tCommon = useTranslations("common");
  const isPausedRef = useRef(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    dragFree: true,
    slidesToScroll: 1,
    watchDrag: true,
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
    const onPointerDown = () => {
      isPausedRef.current = true;
    };
    const onPointerUp = () => {
      isPausedRef.current = false;
    };
    emblaApi.on("pointerDown", onPointerDown);
    emblaApi.on("pointerUp", onPointerUp);
    return () => {
      emblaApi.off("pointerDown", onPointerDown);
      emblaApi.off("pointerUp", onPointerUp);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      if (!isPausedRef.current) {
        emblaApi.scrollNext();
      }
    }, 2400);
    return () => window.clearInterval(timer);
  }, [emblaApi, prefersReducedMotion]);

  return (
    <Section surface="white">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} />

        <div
          className="relative mt-8 sm:mt-10"
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
          }}
          onFocusCapture={() => {
            isPausedRef.current = true;
          }}
          onBlurCapture={() => {
            isPausedRef.current = false;
          }}
        >
          <div
            className="cursor-grab touch-pan-y select-none overflow-hidden py-1 active:cursor-grabbing"
            ref={emblaRef}
            onTouchStart={() => {
              isPausedRef.current = true;
            }}
            onTouchEnd={() => {
              isPausedRef.current = false;
            }}
          >
            <div className="-ms-4 flex items-stretch">
              {categories.map((category) => (
                <div
                  key={category.slug}
                  className="min-w-0 shrink-0 grow-0 basis-[83%] ps-4 md:basis-1/2 lg:basis-1/4"
                >
                  <ProductCard
                    category={category}
                    viewProductsLabel={tCommon("viewProducts")}
                    sizes="(max-width: 768px) 83vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={scrollPrev}
            aria-label={tCommon("previousSlide")}
            className="absolute start-1.5 top-[42%] z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-navy/20 bg-white/85 text-navy/80 opacity-60 shadow-md backdrop-blur-xs transition-all hover:border-navy hover:bg-navy hover:text-white hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:-start-5 sm:h-11 sm:w-11 lg:-start-6"
          >
            <ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={scrollNext}
            aria-label={tCommon("nextSlide")}
            className="absolute end-1.5 top-[42%] z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-navy/20 bg-white/85 text-navy/80 opacity-60 shadow-md backdrop-blur-xs transition-all hover:border-navy hover:bg-navy hover:text-white hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:-end-5 sm:h-11 sm:w-11 lg:-end-6"
          >
            <ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </Section>
  );
}
