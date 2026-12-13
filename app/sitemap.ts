import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://trulot.com",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...(process.env.VERCEL_ENV === "production"
      ? [{ url: "https://trulot.com/san-diego-adu-lot-screening" }]
      : []),
  ];
}
