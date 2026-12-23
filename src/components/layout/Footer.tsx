import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import type { Locale, SiteConfig } from "@/types/content";

export interface FooterProps {
  site: SiteConfig;
  locale: Locale;
}

/** Corporate navy footer with brand summary, quick links, and Muscat contact details. */
export async function Footer({ site, locale }: FooterProps) {
  const tFooter = await getTranslations({ locale, namespace: "footer" });

  return (
    <footer className="bg-navy text-white">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="shrink-0 rounded-[6px] bg-white px-2.5 py-1.5">
                <Image
                  src={site.logo.src}
                  alt={site.logo.alt}
                  width={110}
                  height={40}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-lg font-semibold text-white">
                  {site.companyName}
                </p>
                <p className="mt-0.5 text-xs font-medium text-gold rtl:text-sm">
                  {site.certification} · {site.establishedYear}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/75">
              {site.tagline}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] rtl:text-sm rtl:tracking-normal text-gold">
              {tFooter("quickLinks")}
            </h3>
            <ul className="mt-3 space-y-1">
              {site.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-sm text-white/80 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] rtl:text-sm rtl:tracking-normal text-gold">
              {tFooter("contactUs")}
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>{site.contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <a
                  href={site.contact.phoneHref}
                  dir="ltr"
                  className="inline-flex min-h-[44px] items-center font-medium text-white transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {site.contact.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="bg-navy-deep py-5">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-white/65 rtl:text-sm md:flex-row">
          <p>
            {tFooter("poweredBy")}{" "}
            <a
              href="https://sysassist.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gold transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              SysAssist IT Solution Pvt. Ltd.
            </a>
          </p>
          <p>
            © 2026 {site.companyName} ({site.shortName}).{" "}
            {tFooter("rights")}
          </p>
        </Container>
      </div>
    </footer>
  );
}
