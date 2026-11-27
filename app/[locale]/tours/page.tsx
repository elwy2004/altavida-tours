import Image from "next/image";
import type { Metadata } from "next";

// ISR — rotate the Offer of the Month and any time-based pricing on roll-over.
export const revalidate = 3600;
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { tourCountries, matchesNights, type NightsBucket } from "@/lib/data";
import { getToursL } from "@/lib/i18n/content";
import { waLink } from "@/lib/site";
import TourCard from "@/components/TourCard";
import JsonLd from "@/components/JsonLd";
import MonthlyOffer from "@/components/MonthlyOffer";
import { tourListSchema, breadcrumbSchema } from "@/lib/seo";
import { hreflangLanguages, ogAlternateLocales, OG_LOCALE } from "@/lib/i18n/hreflang";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "tours" });
  const tn = await getTranslations({ locale: params.locale, namespace: "nav" });
  const canonical = params.locale === "en" ? "/tours" : `/${params.locale}/tours`;
  return {
    title: tn("tourPackages"),
    description: t("heroSubtitle"),
    alternates: { canonical, languages: hreflangLanguages("/tours") },
    openGraph: {
      title: `${tn("tourPackages")} — Alta Vida Tours`,
      description: t("heroSubtitle"),
      url: canonical,
      locale: OG_LOCALE[params.locale] || "en_US",
      alternateLocale: ogAlternateLocales(params.locale),
      images: [{ url: "/images/egypt-jordan-dubai.jpg", alt: "Egypt, Jordan and Dubai" }],
    },
  };
}

const anchor = (s: string) => s.replace(/[^a-z]+/gi, "-").toLowerCase();
const countryFromSlug: Record<string, "Egypt" | "Jordan" | "Dubai"> = {
  egypt: "Egypt",
  jordan: "Jordan",
  dubai: "Dubai",
};

export default async function ToursPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: { country?: string; nights?: string };
}) {
  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("tours");
  const tc = await getTranslations("common");

  const tours = getToursL(locale);

  const countryName = searchParams.country
    ? countryFromSlug[searchParams.country.toLowerCase()]
    : undefined;
  const bucket = (["short", "mid", "long"] as const).includes(searchParams.nights as NightsBucket)
    ? (searchParams.nights as NightsBucket)
    : undefined;
  const filtering = !!(countryName || bucket);

  const results = filtering
    ? tours.filter(
        (tr) =>
          (!countryName || tr.country === countryName) &&
          (!bucket || matchesNights(tr.nights, bucket))
      )
    : [];

  return (
    <>
      <JsonLd
        data={[
          tourListSchema(locale),
          breadcrumbSchema(
            [
              { name: "Home", path: "/" },
              { name: "Tour Packages", path: "/tours" },
            ],
            locale
          ),
        ]}
      />

      <section className="relative flex min-h-[60vh] items-end overflow-hidden">
        <Image src="/images/egypt-pyramids-camels.jpg" alt="Camels before the Pyramids of Giza" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/55" />
        <div className="container-x relative z-10 pb-16 pt-36">
          <p className="kicker">{t("heroKicker")}</p>
          <h1 className="mt-4 font-display text-5xl font-light text-cream md:text-7xl">{t("heroTitle")}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">{t("heroSubtitle")}</p>
        </div>
      </section>

      <MonthlyOffer />

      <section className="bg-cream py-20 text-ink">
        <div className="container-x">
          {filtering && (
            <div className="mb-8">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-4">
                <div>
                  <p className="kicker">Results</p>
                  <h2 className="mt-3 font-display text-4xl text-ink md:text-5xl">
                    {t("resultsFound", { count: results.length })}
                  </h2>
                </div>
                <Link href="/tours" className="btn-dark">{tc("clearFilters")}</Link>
              </div>
              {results.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {results.map((tr) => (
                    <div key={tr.slug} className="reveal">
                      <TourCard tour={tr} />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-ink/60">
                  {t("noResults")}{" "}
                  <Link href="/tours" className="font-semibold text-brand-red underline">{t("seeAll")}</Link>
                </p>
              )}
            </div>
          )}

          {!filtering && (
            <>
              <div className="reveal mb-14 flex flex-wrap items-center gap-3 text-sm">
                <span className="font-semibold uppercase tracking-[0.16em] text-ink/50">{tc("destination")}</span>
                {tourCountries.map((c) => (
                  <a key={c} href={`#${anchor(c)}`} className="rounded-full border border-ink/15 px-4 py-1.5 text-ink/70 transition hover:border-brand-red hover:text-brand-red">
                    {c}
                  </a>
                ))}
              </div>

              {tourCountries.map((country) => {
                const countryTours = tours.filter((tr) => tr.country === country);
                if (countryTours.length === 0) return null;
                const bestSellers = countryTours.filter((tr) => tr.featured).slice(0, 3);
                const rest = countryTours.filter((tr) => !bestSellers.includes(tr));
                return (
                  <div key={country} id={anchor(country)} className="scroll-mt-28 pb-8">
                    <div className="reveal mb-10 border-b border-ink/10 pb-4">
                      <p className="kicker">{t("countPackages", { count: countryTours.length })}</p>
                      <h2 className="mt-3 font-display text-4xl text-ink md:text-5xl">{country}</h2>
                    </div>

                    {bestSellers.length > 0 && (
                      <div className="mb-4 pb-14">
                        <div className="reveal mb-6 flex items-center gap-3">
                          <span className="inline-flex items-center gap-2 rounded-full bg-brand-red px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.6-5.2 4.6 1.6 6.8L12 17.3 5.8 20.9l1.6-6.8L2.2 8.9l6.9-.6z" /></svg>
                            {t("bestSellers")}
                          </span>
                          <span className="text-sm text-ink/45">{t("mostBooked", { country })}</span>
                        </div>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                          {bestSellers.map((tr) => (
                            <div key={tr.slug} className="reveal"><TourCard tour={tr} /></div>
                          ))}
                        </div>
                      </div>
                    )}

                    {rest.length > 0 && (
                      <div className="pb-14">
                        <div className="reveal mb-6 flex items-baseline gap-4">
                          <h3 className="font-display text-2xl text-ink/90">{t("allCountryPackages", { country })}</h3>
                          <span className="text-sm text-ink/45">{t("more", { count: rest.length })}</span>
                        </div>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                          {rest.map((tr) => (
                            <div key={tr.slug} className="reveal"><TourCard tour={tr} /></div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </>
          )}

          <div className="reveal mt-6 rounded-3xl bg-ink px-8 py-14 text-center text-cream md:px-16">
            <h2 className="font-display text-3xl md:text-4xl">{t("customTitle")}</h2>
            <p className="mx-auto mt-4 max-w-xl text-cream/75">{t("customText")}</p>
            <a href={waLink("Hello Alta Vida — I'd like a tailor-made itinerary.")} target="_blank" rel="noopener noreferrer" className="btn-red mt-8">
              {t("planCustom")}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
