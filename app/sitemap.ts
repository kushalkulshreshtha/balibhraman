import type { MetadataRoute } from "next";
import { categories } from "@/lib/categories";
import { experiences } from "@/lib/experiences";
import { guides } from "@/lib/guides";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...categories.map((c) => ({ url: absoluteUrl(`/${c.key}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...experiences.map((e) => ({ url: absoluteUrl(`/experiences/${e.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: absoluteUrl("/bali-private-driver"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/guides"), lastModified: now, priority: 0.7 },
    ...guides.map((g) => ({ url: absoluteUrl(`/guides/${g.slug}`), lastModified: new Date(g.updated), priority: 0.7 })),
    { url: absoluteUrl("/about"), lastModified: now, priority: 0.5 },
  ];
}
