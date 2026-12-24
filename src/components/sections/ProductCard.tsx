import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { ProductCategory } from "@/types/content";

export interface ProductCardProps {
  category: ProductCategory;
  viewProductsLabel: string;
  sizes?: string;
  hideDescriptionOnMobile?: boolean;
  className?: string;
}

/** Shared product category card with clean square image, gold rule, Playfair title, and action link. */
export function ProductCard({
  category,
  viewProductsLabel,
  sizes = "(max-width: 768px) 50vw, (max-width: 1440px) 33vw, 20vw",
  hideDescriptionOnMobile = false,
  className,
}: ProductCardProps) {
  return (
    <Link
      href={`/products/${category.slug}`}
      draggable={false}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[12px] border border-navy/10 bg-white text-start shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold hover:shadow-md focus-visible:-translate-y-1 focus-visible:border-gold focus-visible:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
        className,
      )}
    >
      <div className="pointer-events-none relative aspect-square w-full select-none overflow-hidden bg-white p-4">
        <div className="relative h-full w-full">
          <Image
            src={category.image}
            alt={category.title}
            fill
            draggable={false}
            sizes={sizes}
            className="object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between border-t border-navy/10 bg-ivory/40 p-4 sm:p-5">
        <div>
          <div aria-hidden="true" className="h-0.5 w-8 bg-gold me-auto" />
          <h3 className="mt-2.5 font-serif text-base font-semibold leading-snug text-navy rtl:leading-[1.35] sm:text-lg">
            {category.title}
          </h3>
          <p
            className={cn(
              "mt-1.5 line-clamp-1 text-sm text-ink/75",
              hideDescriptionOnMobile && "hidden sm:block",
            )}
          >
            {category.description}
          </p>
        </div>

        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
          <span>{viewProductsLabel}</span>
          <ArrowRight
            className="h-4 w-4 text-gold-dark transition-transform duration-200 ease-out group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
