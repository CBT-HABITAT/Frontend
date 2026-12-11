import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

const lastModified = new Date("2026-02-19");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, lastModified, changeFrequency: "monthly", priority: 1 },
  ];
}
