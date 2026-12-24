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
    poBox: LocalizedText;
    crNumber: string;
    city: LocalizedText;
    country: LocalizedText;
    mapCoordinates: {
      lat: number;
      lng: number;
    };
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
    poBox: string;
    crNumber: string;
    city: string;
    country: string;
    mapCoordinates: {
      lat: number;
      lng: number;
    };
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

export interface LocalizedWhyChooseItem {
  icon: "calendar" | "award" | "layers" | "phone-call";
  title: LocalizedText;
  description: LocalizedText;
}

export interface WhyChooseItem {
  icon: "calendar" | "award" | "layers" | "phone-call";
  title: string;
  description: string;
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
  whyChoose: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    items: LocalizedWhyChooseItem[];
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
  whyChoose: {
    eyebrow: string;
    title: string;
    items: WhyChooseItem[];
  };
  closingCta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    callLabel: string;
    whatsappLabel: string;
  };
}

export type SectorIconName =
  | "building-2"
  | "wrench"
  | "zap"
  | "droplets"
  | "fuel"
  | "wind"
  | "cog"
  | "hard-hat"
  | "utensils-crossed"
  | "cpu"
  | "factory"
  | "briefcase"
  | "graduation-cap"
  | "heart-pulse"
  | "landmark";

export interface LocalizedSectorChip {
  label: LocalizedText;
  icon: SectorIconName;
  href?: string;
}

export interface SectorChip {
  label: string;
  icon: SectorIconName;
  href?: string;
}

export interface LocalizedSectorGroup {
  title: LocalizedText;
  items: LocalizedSectorChip[];
}

export interface SectorGroup {
  title: string;
  items: SectorChip[];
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
  sectorGroups: LocalizedSectorGroup[];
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
  sectorGroups: SectorGroup[];
}

export interface LocalizedProductKeyItem {
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProductKeyItem {
  title: string;
  description: string;
}

export interface LocalizedProductCategory {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  overview: LocalizedText;
  image: string;
  keyItems: LocalizedProductKeyItem[];
}

export interface ProductCategory {
  slug: string;
  title: string;
  description: string;
  overview: string;
  image: string;
  keyItems: ProductKeyItem[];
}

export interface LocalizedServiceScopeGroup {
  title: LocalizedText;
  items: LocalizedText[];
}

export interface ServiceScopeGroup {
  title: string;
  items: string[];
}

export interface LocalizedServiceImage {
  src: string;
  alt: LocalizedText;
  width: number;
  height: number;
  placement?: "side" | "top";
}

export interface ServiceImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  placement?: "side" | "top";
}

export interface LocalizedServiceDetailSubItem {
  label?: LocalizedText;
  text: LocalizedText;
  image?: LocalizedServiceImage;
}

export interface ServiceDetailSubItem {
  label?: string;
  text: string;
  image?: ServiceImage;
}

export interface LocalizedServiceDetailBlock {
  title: LocalizedText;
  paragraphs: LocalizedText[];
  image?: LocalizedServiceImage;
  subGroups?: Array<{
    title?: LocalizedText;
    items: LocalizedServiceDetailSubItem[];
  }>;
}

export interface ServiceDetailBlock {
  title: string;
  paragraphs: string[];
  image?: ServiceImage;
  subGroups?: Array<{
    title?: string;
    items: ServiceDetailSubItem[];
  }>;
}

export interface LocalizedServiceItem {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  icon: "truck" | "cpu" | "satellite-dish" | "clipboard-check";
  scopeGroups: LocalizedServiceScopeGroup[];
  intro?: LocalizedText[];
  checklist?: {
    title: LocalizedText;
    items: LocalizedText[];
  };
  detailBlocks?: LocalizedServiceDetailBlock[];
  statementCards?: Array<{
    title: LocalizedText;
    body: LocalizedText;
  }>;
}

export interface ServiceItem {
  slug: string;
  title: string;
  summary: string;
  icon: "truck" | "cpu" | "satellite-dish" | "clipboard-check";
  scopeGroups: ServiceScopeGroup[];
  intro?: string[];
  checklist?: {
    title: string;
    items: string[];
  };
  detailBlocks?: ServiceDetailBlock[];
  statementCards?: Array<{
    title: string;
    body: string;
  }>;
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
