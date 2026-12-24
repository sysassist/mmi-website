import { industrialBrands, itBrands } from "@/content/brands";
import { clientsList } from "@/content/clients";
import { aboutContent, homeContent } from "@/content/home";
import { productCategories } from "@/content/products";
import { servicesContent } from "@/content/services";
import { siteConfig } from "@/content/site";
import type {
  AboutContent,
  BrandLogo,
  ClientLogo,
  HomeContent,
  Locale,
  LocalizedText,
  ProductCategory,
  ServiceItem,
  SiteConfig,
} from "@/types/content";

function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export async function getSiteConfig(locale: Locale): Promise<SiteConfig> {
  return {
    companyName: siteConfig.companyName,
    shortName: siteConfig.shortName,
    tagline: t(siteConfig.tagline, locale),
    establishedYear: siteConfig.establishedYear,
    certification: t(siteConfig.certification, locale),
    logo: {
      src: siteConfig.logo.src,
      alt: t(siteConfig.logo.alt, locale),
    },
    contact: {
      phoneDisplay: siteConfig.contact.phoneDisplay,
      phoneHref: siteConfig.contact.phoneHref,
      whatsappNumber: siteConfig.contact.whatsappNumber,
      whatsappHref: siteConfig.contact.whatsappHref,
      email: siteConfig.contact.email,
      address: t(siteConfig.contact.address, locale),
      poBox: t(siteConfig.contact.poBox, locale),
      crNumber: siteConfig.contact.crNumber,
      city: t(siteConfig.contact.city, locale),
      country: t(siteConfig.contact.country, locale),
      mapCoordinates: siteConfig.contact.mapCoordinates,
    },
    catalogue: {
      enabled: siteConfig.catalogue.enabled,
      label: t(siteConfig.catalogue.label, locale),
      url: siteConfig.catalogue.url,
    },
    navLinks: siteConfig.navLinks.map((link) => ({
      label: t(link.label, locale),
      href: link.href,
    })),
    ctaButton: {
      label: t(siteConfig.ctaButton.label, locale),
      href: siteConfig.ctaButton.href,
    },
  };
}

export async function getHomeContent(locale: Locale): Promise<HomeContent> {
  return {
    hero: {
      eyebrow: t(homeContent.hero.eyebrow, locale),
      headline: t(homeContent.hero.headline, locale),
      subtext: t(homeContent.hero.subtext, locale),
      primaryCta: {
        label: t(homeContent.hero.primaryCta.label, locale),
        href: homeContent.hero.primaryCta.href,
      },
      secondaryCta: {
        label: t(homeContent.hero.secondaryCta.label, locale),
        href: homeContent.hero.secondaryCta.href,
      },
      image: {
        src: homeContent.hero.image.src,
        alt: t(homeContent.hero.image.alt, locale),
      },
    },
    intro: {
      eyebrow: t(homeContent.intro.eyebrow, locale),
      title: t(homeContent.intro.title, locale),
      body: t(homeContent.intro.body, locale),
      stats: homeContent.intro.stats.map((stat) => ({
        value: stat.value,
        label: t(stat.label, locale),
      })),
    },
    sections: {
      products: {
        eyebrow: t(homeContent.sections.products.eyebrow, locale),
        title: t(homeContent.sections.products.title, locale),
      },
      services: {
        eyebrow: t(homeContent.sections.services.eyebrow, locale),
        title: t(homeContent.sections.services.title, locale),
      },
      brands: {
        eyebrow: t(homeContent.sections.brands.eyebrow, locale),
        title: t(homeContent.sections.brands.title, locale),
      },
      itBrands: {
        eyebrow: t(homeContent.sections.itBrands.eyebrow, locale),
        title: t(homeContent.sections.itBrands.title, locale),
      },
      clients: {
        eyebrow: t(homeContent.sections.clients.eyebrow, locale),
        title: t(homeContent.sections.clients.title, locale),
      },
    },
    whyChoose: {
      eyebrow: t(homeContent.whyChoose.eyebrow, locale),
      title: t(homeContent.whyChoose.title, locale),
      items: homeContent.whyChoose.items.map((item) => ({
        icon: item.icon,
        title: t(item.title, locale),
        description: t(item.description, locale),
      })),
    },
    closingCta: {
      eyebrow: t(homeContent.closingCta.eyebrow, locale),
      title: t(homeContent.closingCta.title, locale),
      subtitle: t(homeContent.closingCta.subtitle, locale),
      callLabel: t(homeContent.closingCta.callLabel, locale),
      whatsappLabel: t(homeContent.closingCta.whatsappLabel, locale),
    },
  };
}

export async function getAboutContent(locale: Locale): Promise<AboutContent> {
  return {
    eyebrow: t(aboutContent.eyebrow, locale),
    title: t(aboutContent.title, locale),
    paragraphs: aboutContent.paragraphs.map((p) => t(p, locale)),
    mission: {
      title: t(aboutContent.mission.title, locale),
      body: t(aboutContent.mission.body, locale),
    },
    vision: {
      title: t(aboutContent.vision.title, locale),
      body: t(aboutContent.vision.body, locale),
    },
    sectorGroups: aboutContent.sectorGroups.map((group) => ({
      title: t(group.title, locale),
      items: group.items.map((item) => ({
        label: t(item.label, locale),
        icon: item.icon,
        href: item.href,
      })),
    })),
  };
}

export async function getProductCategories(
  locale: Locale,
): Promise<ProductCategory[]> {
  return productCategories.map((cat) => ({
    slug: cat.slug,
    title: t(cat.title, locale),
    description: t(cat.description, locale),
    overview: t(cat.overview, locale),
    image: cat.image,
    keyItems: cat.keyItems.map((item) => ({
      title: t(item.title, locale),
      description: t(item.description, locale),
    })),
  }));
}

export async function getProductCategoryBySlug(
  slug: string,
  locale: Locale,
): Promise<ProductCategory | undefined> {
  const cat = productCategories.find((item) => item.slug === slug);
  if (!cat) return undefined;
  return {
    slug: cat.slug,
    title: t(cat.title, locale),
    description: t(cat.description, locale),
    overview: t(cat.overview, locale),
    image: cat.image,
    keyItems: cat.keyItems.map((item) => ({
      title: t(item.title, locale),
      description: t(item.description, locale),
    })),
  };
}

function resolveServiceItem(
  service: (typeof servicesContent)[number],
  locale: Locale,
): ServiceItem {
  return {
    slug: service.slug,
    title: t(service.title, locale),
    summary: t(service.summary, locale),
    icon: service.icon,
    scopeGroups: service.scopeGroups.map((group) => ({
      title: t(group.title, locale),
      items: group.items.map((item) => t(item, locale)),
    })),
    intro: service.intro?.map((p) => t(p, locale)),
    checklist: service.checklist
      ? {
          title: t(service.checklist.title, locale),
          items: service.checklist.items.map((item) => t(item, locale)),
        }
      : undefined,
    detailBlocks: service.detailBlocks?.map((block) => ({
      title: t(block.title, locale),
      paragraphs: block.paragraphs.map((p) => t(p, locale)),
      image: block.image
        ? {
            src: block.image.src,
            alt: t(block.image.alt, locale),
            width: block.image.width,
            height: block.image.height,
            placement: block.image.placement,
          }
        : undefined,
      subGroups: block.subGroups?.map((sub) => ({
        title: sub.title ? t(sub.title, locale) : undefined,
        items: sub.items.map((item) => ({
          label: item.label ? t(item.label, locale) : undefined,
          text: t(item.text, locale),
          image: item.image
            ? {
                src: item.image.src,
                alt: t(item.image.alt, locale),
                width: item.image.width,
                height: item.image.height,
                placement: item.image.placement,
              }
            : undefined,
        })),
      })),
    })),
    statementCards: service.statementCards?.map((card) => ({
      title: t(card.title, locale),
      body: t(card.body, locale),
    })),
  };
}

export async function getServices(locale: Locale): Promise<ServiceItem[]> {
  return servicesContent.map((service) => resolveServiceItem(service, locale));
}

export async function getServiceBySlug(
  slug: string,
  locale: Locale,
): Promise<ServiceItem | undefined> {
  const service = servicesContent.find((item) => item.slug === slug);
  if (!service) return undefined;
  return resolveServiceItem(service, locale);
}

export async function getIndustrialBrands(): Promise<BrandLogo[]> {
  return industrialBrands;
}

export async function getItBrands(): Promise<BrandLogo[]> {
  return itBrands;
}

export async function getClients(): Promise<ClientLogo[]> {
  return clientsList;
}
