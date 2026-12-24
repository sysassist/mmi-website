import type { MetadataRoute } from "next";
import { getProductCategories, getServices } from "@/lib/content";
import { getSiteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [categories, services] = await Promise.all([
    getProductCategories("en"),
    getServices("en"),
  ]);

  const staticPaths = [
    "",
    "/about",
    "/products",
    "/services",
    "/catalogue",
    "/contact",
  ];
  const productPaths = categories.map((c) => `/products/${c.slug}`);
  const servicePaths = services.map((s) => `/services/${s.slug}`);
  const allPaths = [...staticPaths, ...productPaths, ...servicePaths];

  return allPaths.flatMap((path) => {
    const enUrl = `${siteUrl}/en${path}`;
    const arUrl = `${siteUrl}/ar${path}`;
    const alternates = {
      languages: {
        en: enUrl,
        ar: arUrl,
      },
    };

    return [
      {
        url: enUrl,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.8,
        alternates,
      },
      {
        url: arUrl,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.8,
        alternates,
      },
    ];
  });
}
