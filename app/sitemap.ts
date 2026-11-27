import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { destinations, tours } from "@/lib/data";
import { locales, routing } from "@/i18n/routing";
import { localePath } from "@/lib/i18n/hreflang";

/**
 * Multilingual sitemap. Every canonical page emits one URL per locale, with
 * `alternates.languages` mapping every other locale (and `x-default`) so
 * Google serves the right language variant instead of treating them as
 * duplicates. The default (English) locale is served unprefixed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const paths: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/tours", priority: 0.9, changeFrequency: "weekly" },
    { path: "/destinations", priority: 0.9, changeFrequency: "monthly" },
    { path: "/tailor-made", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/booking-terms", priority: 0.3, changeFrequency: "yearly" },
    ...destinations.map((d) => ({
      path: `/destinations/${d.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...tours.map((t) => ({
      path: `/tours/${t.slug}`,
      priority: 0.75,
      changeFrequency: "monthly" as const,
    })),
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const p of paths) {
    const languages: Record<string, string> = {};
    for (const l of locales) languages[l] = `${site.url}${localePath(l, p.path)}`;
    languages["x-default"] = `${site.url}${localePath(routing.defaultLocale, p.path)}`;

    for (const l of locales) {
      entries.push({
        url: `${site.url}${localePath(l, p.path)}`,
        lastModified: now,
        changeFrequency: p.changeFrequency,
        priority: l === routing.defaultLocale ? p.priority : Math.max(0.3, p.priority - 0.1),
        alternates: { languages },
      });
    }
  }

  return entries;
}
