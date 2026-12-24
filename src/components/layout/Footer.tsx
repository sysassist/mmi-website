import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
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
  const cityToken = `${locale === "ar" ? "،" : ","} ${site.contact.city}`;
  const cityIndex = site.contact.address.indexOf(cityToken);
  const addressLine1 =
    cityIndex !== -1
      ? site.contact.address.slice(0, cityIndex + 1)
      : site.contact.address;
  const addressLine2 =
    cityIndex !== -1
      ? site.contact.address.slice(cityIndex + 2)
      : null;

  return (
    <footer className="bg-navy text-white">
      <Container className="py-6 sm:py-8">
        <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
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

            <p className="mt-3 max-w-[65ch] text-start text-[15px] leading-[1.65] text-white/80 sm:text-pretty sm:text-sm">
              {tFooter("description")}
            </p>
          </div>

          <div className="sm:col-span-1 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] rtl:text-sm rtl:tracking-normal text-gold">
              {tFooter("quickLinks")}
            </h3>
            <ul className="mt-1.5 grid grid-cols-2 gap-x-6 sm:flex sm:flex-col sm:items-start">
              {site.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center whitespace-nowrap text-sm text-white/80 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:min-h-[28px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-1 lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] rtl:text-sm rtl:tracking-normal text-gold">
              {tFooter("contactUs")}
            </h3>
            <ul className="mt-2 space-y-2.5 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-xs font-semibold text-gold">
                    {tFooter("shopLabel")}
                  </span>
                  <span className="mt-0.5 block">{addressLine1}</span>
                  {addressLine2 ? (
                    <span className="block">{addressLine2}</span>
                  ) : null}
                  <span className="mt-1.5 block text-xs font-semibold text-gold">
                    {tFooter("postalLabel")}
                  </span>
                  <span className="mt-0.5 block text-white/70">
                    {site.contact.poBox}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <a
                  href={site.contact.phoneHref}
                  dir="ltr"
                  className="inline-flex min-h-[44px] items-center font-medium text-white transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:min-h-[28px]"
                >
                  {site.contact.phoneDisplay}
                </a>
              </li>
              {site.contact.email && site.contact.email !== "TBD" ? (
                <li className="flex items-center gap-3">
                  <Mail
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${site.contact.email}`}
                    dir="ltr"
                    className="inline-flex min-h-[44px] items-center font-medium text-white transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:min-h-[28px]"
                  >
                    {site.contact.email}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      </Container>

      <div className="bg-navy-deep pt-3 pb-14 lg:py-2.5">
        <Container className="flex flex-col items-center justify-between gap-2 text-center text-xs text-white/65 rtl:text-sm lg:flex-row lg:pe-12 lg:text-start 2xl:pe-8">
          <p>
            {tFooter("poweredBy")}{" "}
            <a
              href="https://sysassist.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gold transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              SysAssist IT Solution Pvt. Ltd            </a>
          </p>
          <p>
            © 2026 {tFooter("copyrightCompany")}{" "}
            {tFooter("rights")} · {tFooter("crLabel")}{" "}
            <span dir="ltr">{site.contact.crNumber}</span>
          </p>
        </Container>
      </div>
    </footer>
  );
}
