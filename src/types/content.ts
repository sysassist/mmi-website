export type Locale = "en" | "ar";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface LocalizedNavLink {
  label: LocalizedText;
  href: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface LocalizedSiteConfig {
  companyName: string;
  shortName: string;
  tagline: LocalizedText;
  establishedYear: number;
  certification: LocalizedText;
  logo: {
    src: string;
    alt: LocalizedText;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    whatsappHref: string;
    email: string;
    address: LocalizedText;
    city: LocalizedText;
    country: LocalizedText;
  };
  catalogue: {
    enabled: boolean;
    label: LocalizedText;
    url: string;
  };
  navLinks: LocalizedNavLink[];
  ctaButton: LocalizedNavLink;
}

export interface SiteConfig {
  companyName: string;
  shortName: string;
  tagline: string;
  establishedYear: number;
  certification: string;
  logo: {
    src: string;
    alt: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    whatsappHref: string;
    email: string;
    address: string;
    city: string;
    country: string;
  };
  catalogue: {
    enabled: boolean;
    label: string;
    url: string;
  };
  navLinks: NavLink[];
  ctaButton: NavLink;
}

export interface LocalizedHeroStat {
  value: string;
  label: LocalizedText;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface LocalizedHomeContent {
  hero: {
    eyebrow: LocalizedText;
    headline: LocalizedText;
    subtext: LocalizedText;
    primaryCta: LocalizedNavLink;
    secondaryCta: LocalizedNavLink;
    image: {
      src: string;
      alt: LocalizedText;
    };
  };
  intro: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    body: LocalizedText;
    stats: LocalizedHeroStat[];
  };
  sections: {
    products: {
      eyebrow: LocalizedText;
      title: LocalizedText;
    };
    services: {
      eyebrow: LocalizedText;
      title: LocalizedText;
    };
    brands: {
      eyebrow: LocalizedText;
      title: LocalizedText;
    };
    itBrands: {
      eyebrow: LocalizedText;
      title: LocalizedText;
    };
    clients: {
      eyebrow: LocalizedText;
      title: LocalizedText;
    };
  };
  closingCta: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    subtitle: LocalizedText;
    callLabel: LocalizedText;
    whatsappLabel: LocalizedText;
  };
}

export interface HomeContent {
  hero: {
    eyebrow: string;
    headline: string;
    subtext: string;
    primaryCta: NavLink;
    secondaryCta: NavLink;
    image: {
      src: string;
      alt: string;
    };
  };
  intro: {
    eyebrow: string;
    title: string;
    body: string;
    stats: HeroStat[];
  };
  sections: {
    products: {
      eyebrow: string;
      title: string;
    };
    services: {
      eyebrow: string;
      title: string;
    };
    brands: {
      eyebrow: string;
      title: string;
    };
    itBrands: {
      eyebrow: string;
      title: string;
    };
    clients: {
      eyebrow: string;
      title: string;
    };
  };
  closingCta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    callLabel: string;
    whatsappLabel: string;
  };
}

export interface LocalizedAboutContent {
  eyebrow: LocalizedText;
  title: LocalizedText;
  paragraphs: LocalizedText[];
  mission: {
    title: LocalizedText;
    body: LocalizedText;
  };
  vision: {
    title: LocalizedText;
    body: LocalizedText;
  };
  sectors: LocalizedText[];
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  mission: {
    title: string;
    body: string;
  };
  vision: {
    title: string;
    body: string;
  };
  sectors: string[];
}

export interface LocalizedProductCategory {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  items: LocalizedText[];
}

export interface ProductCategory {
  slug: string;
  title: string;
  description: string;
  image: string;
  items: string[];
}

export interface LocalizedServiceScopeGroup {
  title: LocalizedText;
  items: LocalizedText[];
}

export interface ServiceScopeGroup {
  title: string;
  items: string[];
}

export interface LocalizedServiceItem {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  icon: "truck" | "cpu" | "satellite-dish" | "clipboard-check";
  scopeGroups: LocalizedServiceScopeGroup[];
}

export interface ServiceItem {
  slug: string;
  title: string;
  summary: string;
  icon: "truck" | "cpu" | "satellite-dish" | "clipboard-check";
  scopeGroups: ServiceScopeGroup[];
}

export interface BrandLogo {
  id: string;
  name: string;
  logo: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  logo: string;
}
