"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { SiteConfig } from "@/types/content";

export interface WhatsAppFloatProps {
  site: SiteConfig;
}

/** Floating WhatsApp quick-enquiry button stacked above the chatbot launcher. */
export function WhatsAppFloat({ site }: WhatsAppFloatProps) {
  const tCommon = useTranslations("common");
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);

  const whatsappUrl = `${site.contact.whatsappHref}?text=${encodeURIComponent(
    tCommon("whatsappGreeting"),
  )}`;

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let stopTimer: number | undefined;

    const handleScroll = () => {
      if (window.innerWidth >= 640) {
        setHiddenOnScroll(false);
        return;
      }

      const currentY = window.scrollY;
      if (currentY > lastScrollY + 4) {
        setHiddenOnScroll(true);
      } else if (currentY < lastScrollY - 4) {
        setHiddenOnScroll(false);
      }
      lastScrollY = currentY;

      if (stopTimer !== undefined) {
        window.clearTimeout(stopTimer);
      }
      stopTimer = window.setTimeout(() => {
        setHiddenOnScroll(false);
      }, 450);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (stopTimer !== undefined) {
        window.clearTimeout(stopTimer);
      }
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-[68px] end-3 z-40 transition-all duration-200 sm:pointer-events-auto sm:bottom-24 sm:end-6 sm:translate-y-0 sm:opacity-100",
        hiddenOnScroll && "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={tCommon("whatsappEnquiry")}
        className="peer relative flex h-12 w-12 items-center justify-center rounded-full text-[#25D366] drop-shadow-[0_6px_14px_rgba(11,31,58,0.22)] transition-transform duration-300 hover:-translate-y-1 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 sm:mx-1 sm:h-14 sm:w-14"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-10 w-10 sm:h-12 sm:w-12"
          aria-hidden="true"
        >
          <path
            fill="#ffffff"
            d="M16.004 3.5C9.1 3.5 3.5 9.1 3.5 16.004c0 2.35.65 4.6 1.82 6.58L3.4 28.7l6.25-1.64a12.5 12.5 0 0 0 6.354 1.68c6.9 0 12.5-5.6 12.5-12.5S22.904 3.5 16.004 3.5z"
          />
          <path
            fill="currentColor"
            d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.353.615 4.651 1.784 6.677L2.56 29.59l7.082-1.857a13.28 13.28 0 0 0 6.362 1.617h.006c7.363 0 13.337-5.973 13.337-13.34 0-3.562-1.387-6.912-3.907-9.432a13.25 13.25 0 0 0-9.436-3.911zm0 24.442h-.005a11.06 11.06 0 0 1-5.639-1.544l-.405-.24-4.202 1.102 1.122-4.097-.264-.42a11.03 11.03 0 0 1-1.693-5.89c0-6.105 4.967-11.072 11.077-11.072 2.958 0 5.738 1.153 7.828 3.245a11.005 11.005 0 0 1 3.243 7.832c0 6.108-4.968 11.084-11.062 11.084zm6.073-8.299c-.333-.167-1.97-.972-2.275-1.083-.305-.111-.527-.167-.749.167-.222.333-.86 1.083-1.055 1.305-.194.222-.388.25-.721.083-.333-.167-1.406-.518-2.678-1.652-.99-.883-1.658-1.973-1.852-2.306-.194-.333-.021-.513.146-.679.15-.149.333-.389.5-.583.167-.194.222-.333.333-.555.111-.222.056-.417-.028-.583-.083-.167-.749-1.805-1.027-2.472-.27-.65-.545-.562-.749-.572-.194-.01-.416-.012-.638-.012s-.583.083-.888.417c-.305.333-1.166 1.139-1.166 2.777s1.194 3.221 1.36 3.443c.167.222 2.349 3.586 5.691 5.028.795.343 1.416.548 1.9.701.798.254 1.525.218 2.099.132.64-.096 1.97-.805 2.248-1.583.277-.778.277-1.444.194-1.583-.083-.139-.305-.222-.638-.389z"
          />
        </svg>
      </a>

      <div className="pointer-events-none absolute end-full top-1/2 me-3 hidden -translate-y-1/2 translate-x-2 opacity-0 transition-all duration-200 peer-hover:translate-x-0 peer-hover:opacity-100 peer-focus-visible:translate-x-0 peer-focus-visible:opacity-100 sm:block rtl:-translate-x-2 rtl:peer-hover:translate-x-0 rtl:peer-focus-visible:translate-x-0">
        <div className="rounded-xl border border-navy/10 bg-white px-3.5 py-2 text-start shadow-[0_16px_40px_rgba(15,23,42,0.16)]">
          <p className="whitespace-nowrap text-sm font-semibold text-navy">
            {tCommon("whatsappEnquiry")}
          </p>
        </div>
      </div>
    </div>
  );
}
