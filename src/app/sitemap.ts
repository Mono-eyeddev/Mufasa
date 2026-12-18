
import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const pages = [
    "",
    "/photography",
    "/graphic-design",
    "/film",
    "/branding",
  ];

  return pages.map((page, index) => ({
    url: `${base}${page}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: index === 0 ? 1 : 0.8,
  }));
}
