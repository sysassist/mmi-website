import type { LocalizedSiteConfig } from "@/types/content";

export const siteConfig: LocalizedSiteConfig = {
  companyName: "Mohamed Murad International",
  shortName: "MMI",
  tagline: {
    en: "Supplying Oman’s industry with confidence",
    ar: "تزويد قطاع الصناعة في عُمان بثقة",
  },
  establishedYear: 1993,
  certification: {
    en: "Riyada Certified",
    ar: "شركة معتمدة من ريادة",
  },
  logo: {
    src: "/assets/logo/mmi-mark.png",
    alt: {
      en: "Mohamed Murad International (MMI) logo",
      ar: "شعار Mohamed Murad International (MMI)",
    },
  },
  contact: {
    phoneDisplay: "+968 7828 2013",
    phoneHref: "tel:+96878282013",
    whatsappNumber: "96878282013",
    whatsappHref: "https://wa.me/96878282013",
    email: "TBD",
    address: {
      en: "Shop 761, Honda Road Area, Ruwi, Muscat, Sultanate of Oman",
      ar: "محل 761، منطقة شارع هوندا، روي، مسقط، سلطنة عُمان",
    },
    city: {
      en: "Muscat",
      ar: "مسقط",
    },
    country: {
      en: "Sultanate of Oman",
      ar: "سلطنة عُمان",
    },
  },
  catalogue: {
    enabled: false,
    label: {
      en: "Download Catalogue",
      ar: "تحميل الكتالوج",
    },
    url: "TBD",
  },
  navLinks: [
    { label: { en: "Home", ar: "الرئيسية" }, href: "/" },
    { label: { en: "About Us", ar: "من نحن" }, href: "/about" },
    { label: { en: "Products", ar: "المنتجات" }, href: "/products" },
    { label: { en: "Services", ar: "الخدمات" }, href: "/services" },
    { label: { en: "Contact", ar: "تواصل معنا" }, href: "/contact" },
  ],
  ctaButton: {
    label: { en: "Get a Quote", ar: "اطلب عرض سعر" },
    href: "/contact",
  },
};
