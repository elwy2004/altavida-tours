import { site } from "@/lib/site";
import { routing, locales } from "@/i18n/routing";

/**
 * Return the canonical URL for a page in a given locale.
 * `path` must start with "/" and NOT include the locale prefix
 *   (e.g. "/tours/foo", "/about", or "/" for the home page).
 * The default (English) locale is served unprefixed to match `localePrefix:"as-needed"`.
 */
export function localePath(locale: string, path: string): string {
  const clean = path === "/" ? "" : path;
  return locale === routing.defaultLocale ? `/${clean.replace(/^\//, "")}` : `/${locale}${clean}`;
}

/**
 * hreflang alternates map for a page, keyed by locale code (+ x-default).
 * Every next-intl catalog language points to its own URL for the same page.
 * `x-default` points at the English variant, per Google's recommendation.
 */
export function hreflangLanguages(path: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of locales) out[l] = localePath(l, path);
  out["x-default"] = localePath(routing.defaultLocale, path);
  return out;
}

/** Absolute canonical URL for a page in a locale (used in JSON-LD, sitemap). */
export function absLocalePath(locale: string, path: string): string {
  return `${site.url}${localePath(locale, path)}`;
}

/** OpenGraph locale code (Facebook's `xx_YY` format) for each catalog locale. */
export const OG_LOCALE: Record<string, string> = {
  en: "en_US",
  es: "es_ES",
  pt: "pt_PT",
  it: "it_IT",
  fr: "fr_FR",
};

/** OpenGraph `alternateLocale` — every other locale for a page. */
export function ogAlternateLocales(locale: string): string[] {
  return locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l] || l);
}
