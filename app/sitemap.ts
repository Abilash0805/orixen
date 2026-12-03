import type { MetadataRoute } from "next";
import { INDUSTRY_PAGES } from "@/lib/industries";
import { SERVICES } from "@/lib/services";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
    images: [absoluteUrl(`${path === "/" ? "" : path}/opengraph-image`)],
  });
  return [
    page("/", 1, "weekly"),
    ...SERVICES.map((s) => page(`/services/${s.slug}`, 0.9)),
    ...INDUSTRY_PAGES.map((i) => page(`/industries/${i.slug}`, 0.85)),
    page("/about", 0.6, "yearly"),
    page("/contact", 0.7, "yearly"),
  ];
}
