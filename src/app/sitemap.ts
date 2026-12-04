import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/guides";
import { SITE_URL, LOCALES } from "@/lib/site";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    const prefix = `${SITE_URL}${locale === "en" ? "" : `/${locale}`}`;
    const languages = Object.fromEntries(
      LOCALES.map((l) => [l, `${SITE_URL}${l === "en" ? "" : `/${l}`}`])
    );

    entries.push({
      url: prefix,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: { languages },
    });

    for (const path of ["/services", "/about"]) {
      entries.push({
        url: `${prefix}${path}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: path === "/services" ? 0.9 : 0.5,
        alternates: {
          languages: Object.fromEntries(
            LOCALES.map((l) => [l, `${SITE_URL}${l === "en" ? "" : `/${l}`}${path}`])
          ),
        },
      });
    }

    for (const service of services) {
      entries.push({
        url: `${prefix}/services/${service.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: Object.fromEntries(
            LOCALES.map((l) => [l, `${SITE_URL}${l === "en" ? "" : `/${l}`}/services/${service.slug}`])
          ),
        },
      });
    }
  }

  for (const post of getAllPosts()) {
    for (const locale of LOCALES) {
      entries.push({
        url: `${SITE_URL}${locale === "en" ? "" : `/${locale}`}/guides/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
