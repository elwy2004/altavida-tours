import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import LegalPage from "@/components/LegalPage";
import { bookingTerms } from "@/lib/legal";
import { hreflangLanguages, ogAlternateLocales, OG_LOCALE } from "@/lib/i18n/hreflang";

const DESCRIPTION = "Booking terms for Alta Vida Tours: proposals, deposits, payments, changes and cancellations.";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "legal" });
  const canonical = params.locale === "en" ? "/booking-terms" : `/${params.locale}/booking-terms`;
  return {
    title: t("termsTitle"),
    description: DESCRIPTION,
    alternates: { canonical, languages: hreflangLanguages("/booking-terms") },
    openGraph: {
      title: `${t("termsTitle")} — Alta Vida Tours`,
      description: DESCRIPTION,
      url: canonical,
      locale: OG_LOCALE[params.locale] || "en_US",
      alternateLocale: ogAlternateLocales(params.locale),
    },
  };
}

export default async function BookingTermsPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("legal");
  return <LegalPage title={t("termsTitle")} doc={bookingTerms} englishNote={t("englishNote") || undefined} />;
}
