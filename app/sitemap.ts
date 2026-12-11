import type { MetadataRoute } from "next";
import { gallery, images, site } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: site.url,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${site.url}/logo-dark.png`,
        `${site.url}/logo-dark.png`,
        images.hero,
      ],
    },
    {
      url: `${site.url}/gallery`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      images: gallery.map((g) => g.src),
    },
    {
      url: `${site.url}${site.founderSlug}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}
