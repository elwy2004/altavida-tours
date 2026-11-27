import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale, getTranslations } from "next-intl/server";
import "../globals.css";
import { site } from "@/lib/site";
import { routing, locales, type Locale } from "@/i18n/routing";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import JsonLd from "@/components/JsonLd";
import MetaPixel from "@/components/MetaPixel";
import UTMCapture from "@/components/UTMCapture";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import { hreflangLanguages, ogAlternateLocales } from "@/lib/i18n/hreflang";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const ogImage = {
  url: "/images/egypt-pyramids-camels.jpg",
  width: 1600,
  height: 1067,
  alt: "Camels crossing the desert before the Pyramids of Giza at sunset — Alta Vida Tours",
};

const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  pt: "pt_PT",
  it: "it_IT",
  fr: "fr_FR",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const languages = hreflangLanguages("/");

  return {
    metadataBase: new URL(site.url),
    title: {
      default: t("homeTitle"),
      template: `%s — ${site.name}`,
    },
    description: t("homeDescription"),
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    category: "travel",
    keywords: t("keywords").split(",").map((k) => k.trim()),
    alternates: {
      canonical: locale === routing.defaultLocale ? "/" : `/${locale}`,
      languages,
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: OG_LOCALE[locale as Locale] || "en_US",
      alternateLocale: ogAlternateLocales(locale),
      url: locale === routing.defaultLocale ? site.url : `${site.url}/${locale}`,
      countryName: "Egypt",
      title: t("homeTitle"),
      description: t("homeDescription"),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: t("homeTitle"),
      description: t("homeDescription"),
      images: [ogImage.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    formatDetection: { telephone: true, address: true, email: true },
    icons: { icon: "/icon.jpg", apple: "/icon.jpg" },
    other: {
      "geo.region": "EG-GZ",
      "geo.placename": "Giza, Egypt",
      "geo.position": "29.9773;31.1325",
      ICBM: "29.9773, 31.1325",
    },
  };
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={`${display.variable} ${sans.variable}`}>
      <body className="bg-ink text-cream">
        <NextIntlClientProvider>
          <JsonLd data={[organizationSchema(), websiteSchema(locale)]} />
          <MetaPixel />
          <UTMCapture />
          <Reveal />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
