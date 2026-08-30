import type { MetadataRoute } from "next";

import { business } from "@/data/business";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${business.siteUrl}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${business.siteUrl}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${business.siteUrl}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
