import { getTranslations } from "next-intl/server";
import type { Locale, SiteConfig } from "@/types/content";

export interface WhatsAppButtonProps {
  site: SiteConfig;
  locale: Locale;
}

/** Floating WhatsApp icon button anchored to the bottom-end corner. */
export async function WhatsAppButton({ site, locale }: WhatsAppButtonProps) {
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const encodedGreeting = encodeURIComponent(tCommon("whatsappGreeting"));
  const href = `${site.contact.whatsappHref}?text=${encodedGreeting}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={tCommon("whatsappEnquiry")}
      title={tCommon("whatsappEnquiry")}
      className="fixed bottom-5 end-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#20BD5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-9 w-9 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.353.615 4.651 1.784 6.677L2.56 29.59l7.082-1.857a13.28 13.28 0 0 0 6.362 1.617h.006c7.363 0 13.337-5.973 13.337-13.34 0-3.562-1.387-6.912-3.907-9.432a13.25 13.25 0 0 0-9.436-3.911zm0 24.442h-.005a11.06 11.06 0 0 1-5.639-1.544l-.405-.24-4.202 1.102 1.122-4.097-.264-.42a11.03 11.03 0 0 1-1.693-5.89c0-6.105 4.967-11.072 11.077-11.072 2.958 0 5.738 1.153 7.828 3.245a11.005 11.005 0 0 1 3.243 7.832c0 6.108-4.968 11.084-11.062 11.084zm6.073-8.299c-.333-.167-1.97-.972-2.275-1.083-.305-.111-.527-.167-.749.167-.222.333-.86 1.083-1.055 1.305-.194.222-.388.25-.721.083-.333-.167-1.406-.518-2.678-1.652-.99-.883-1.658-1.973-1.852-2.306-.194-.333-.021-.513.146-.679.15-.149.333-.389.5-.583.167-.194.222-.333.333-.555.111-.222.056-.417-.028-.583-.083-.167-.749-1.805-1.027-2.472-.27-.65-.545-.562-.749-.572-.194-.01-.416-.012-.638-.012s-.583.083-.888.417c-.305.333-1.166 1.139-1.166 2.777s1.194 3.221 1.36 3.443c.167.222 2.349 3.586 5.691 5.028.795.343 1.416.548 1.9.701.798.254 1.525.218 2.099.132.64-.096 1.97-.805 2.248-1.583.277-.778.277-1.444.194-1.583-.083-.139-.305-.222-.638-.389z" />
      </svg>
    </a>
  );
}
