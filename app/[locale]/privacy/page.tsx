import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import LegalPage from "@/components/LegalPage";
import { privacyPolicy } from "@/lib/legal";
import { hreflangLanguages, ogAlternateLocales, OG_LOCALE } from "@/lib/i18n/hreflang";

const DESCRIPTION = "Privacy policy for Alta Vida Tours: what we collect, why, who we share it with and your rights.";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "legal" });
  const canonical = params.locale === "en" ? "/privacy" : `/${params.locale}/privacy`;
  return {
    title: t("privacyTitle"),
    description: DESCRIPTION,
    alternates: { canonical, languages: hreflangLanguages("/privacy") },
    openGraph: {
      title: `${t("privacyTitle")} — Alta Vida Tours`,
      description: DESCRIPTION,
      url: canonical,
      locale: OG_LOCALE[params.locale] || "en_US",
      alternateLocale: ogAlternateLocales(params.locale),
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("legal");
  return <LegalPage title={t("privacyTitle")} doc={privacyPolicy} englishNote={t("englishNote") || undefined} />;
}
