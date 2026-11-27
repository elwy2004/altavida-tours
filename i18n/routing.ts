import { defineRouting } from "next-intl/routing";

export const locales = ["en", "es", "pt", "it", "fr"] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  pt: "Português",
  it: "Italiano",
  fr: "Français",
};

export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  // English keeps its existing unprefixed URLs; others get /es, /pt, /it, /fr.
  localePrefix: "as-needed",
});
