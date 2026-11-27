import Image from "next/image";
import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { site, waLink } from "@/lib/site";
import { getDestinationsL } from "@/lib/i18n/content";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { hreflangLanguages, ogAlternateLocales, OG_LOCALE, absLocalePath } from "@/lib/i18n/hreflang";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "destinationsPage" });
  const canonical = params.locale === "en" ? "/destinations" : `/${params.locale}/destinations`;
  return {
    title: t("heroTitle"),
    description: t("heroSubtitle"),
    alternates: { canonical, languages: hreflangLanguages("/destinations") },
    openGraph: {
      title: `${t("heroTitle")} — Alta Vida Tours`,
      description: t("heroSubtitle"),
      url: canonical,
      locale: OG_LOCALE[params.locale] || "en_US",
      alternateLocale: ogAlternateLocales(params.locale),
      images: [{ url: "/images/jordan-petra.jpg", alt: "The Treasury at Petra, Jordan" }],
    },
  };
}

export default async function DestinationsPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("destinationsPage");
  const th = await getTranslations("home");
  const destinations = getDestinationsL(locale);

  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Alta Vida Tours — Destinations",
    numberOfItems: destinations.length,
    itemListElement: destinations.map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: d.name,
      url: absLocalePath(locale, `/destinations/${d.slug}`),
    })),
  };

  return (
    <>
      <JsonLd
        data={[
          listSchema,
          breadcrumbSchema(
            [
              { name: "Home", path: "/" },
              { name: "Destinations", path: "/destinations" },
            ],
            locale
          ),
        ]}
      />

      <section className="relative flex min-h-[60vh] items-end overflow-hidden">
        <Image src="/images/jordan-petra.jpg" alt="The Treasury at Petra, Jordan" fill priority sizes="100vw" className="animate-slow-zoom object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/55" />
        <div className="container-x relative z-10 pb-16 pt-36">
          <p className="kicker">{t("heroKicker")}</p>
          <h1 className="mt-4 font-display text-5xl font-light text-cream md:text-7xl">{t("heroTitle")}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">{t("heroSubtitle")}</p>
        </div>
      </section>

      <section className="bg-cream py-20 text-ink">
        <div className="container-x">
          <div className="reveal flex flex-col items-end justify-between gap-6 md:flex-row">
            <div>
              <p className="kicker">{t("kicker")}</p>
              <h2 className="mt-5 max-w-xl font-display text-4xl leading-tight text-ink md:text-5xl">{t("title")}</h2>
            </div>
            <p className="max-w-sm text-ink/60">{t("lead")}</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {destinations.map((d) => (
              <Link key={d.slug} href={`/destinations/${d.slug}`} className="group reveal relative min-h-[440px] overflow-hidden rounded-3xl">
                <Image src={d.card} alt={d.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-redSoft">{d.kicker}</p>
                  <h3 className="mt-2 font-display text-3xl text-cream md:text-4xl">{d.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/70">{d.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cream transition-transform group-hover:translate-x-1">
                    {th("discover")} {d.name}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20">
        <div className="container-x reveal text-center">
          <p className="kicker kicker-center justify-center">{t("ctaKicker")}</p>
          <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl text-cream md:text-5xl">{t("ctaTitle")}</h2>
          <p className="mx-auto mt-5 max-w-xl text-cream/70">{t("ctaText")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/tours" className="btn-red">{t("browse")}</Link>
            <a href={waLink("Hello Alta Vida — I'd like to plan a multi-destination trip.")} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
