import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://manjaapsingh.com/",
      lastModified: new Date("2026-12-12"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://manjaapsingh.com/education",
      lastModified: new Date("2026-12-12"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
