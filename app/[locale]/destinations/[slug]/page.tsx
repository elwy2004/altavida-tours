import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { locales, type Locale } from "@/i18n/routing";
import { destinations } from "@/lib/data";
import { getDestinationL, getDestinationsL, getToursL } from "@/lib/i18n/content";
import { site, waLink } from "@/lib/site";
import TourCard from "@/components/TourCard";
import JsonLd from "@/components/JsonLd";
import { destinationSchema, breadcrumbSchema } from "@/lib/seo";
import { hreflangLanguages, ogAlternateLocales, OG_LOCALE } from "@/lib/i18n/hreflang";

export function generateStaticParams() {
  return locales.flatMap((locale) => destinations.map((d) => ({ locale, slug: d.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const d = getDestinationL(params.slug, params.locale as Locale);
  if (!d) return {};
  const title = `${d.name} Tours — ${d.kicker}`;
  const canonical =
    params.locale === "en" ? `/destinations/${d.slug}` : `/${params.locale}/destinations/${d.slug}`;
  return {
    title,
    description: d.blurb,
    alternates: { canonical, languages: hreflangLanguages(`/destinations/${d.slug}`) },
    openGraph: {
      title: `${title} — ${site.name}`,
      description: d.blurb,
      url: canonical,
      locale: OG_LOCALE[params.locale] || "en_US",
      alternateLocale: ogAlternateLocales(params.locale),
      images: [{ url: d.hero, alt: `${d.name} — ${d.kicker}` }],
    },
    twitter: { card: "summary_large_image", title, description: d.blurb, images: [d.hero] },
  };
}

export default async function DestinationPage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const d = getDestinationL(params.slug, locale);
  if (!d) notFound();

  const t = await getTranslations("destinationDetail");
  const related = getToursL(locale).filter((tr) => tr.country === d.name).slice(0, 6);
  const others = getDestinationsL(locale).filter((x) => x.slug !== d.slug);

  const dSchema = destinationSchema(d.slug, locale);

  return (
    <>
      <JsonLd
        data={[
          ...(dSchema ? [dSchema] : []),
          breadcrumbSchema(
            [
              { name: "Home", path: "/" },
              { name: d.name, path: `/destinations/${d.slug}` },
            ],
            locale
          ),
        ]}
      />
      {/* HERO */}
      <section className="relative flex min-h-[85vh] items-end overflow-hidden">
        <Image src={d.hero} alt={d.name} fill priority sizes="100vw" className="animate-slow-zoom object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/50" />
        <div className="container-x relative z-10 pb-16 pt-32">
          <Link href="/destinations" className="mb-6 inline-flex items-center gap-2 text-sm text-cream/70 hover:text-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M11 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {t("allDestinations")}
          </Link>
          <p className="kicker">{d.kicker}</p>
          <h1 className="mt-4 font-display text-6xl font-light text-cream md:text-8xl">{d.name}</h1>
          <p className="mt-2 text-sm uppercase tracking-[0.24em] text-cream/60">{d.country}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">{d.blurb}</p>
        </div>
      </section>

      {/* INTRO + FACTS */}
      <section className="bg-cream py-20 text-ink">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="reveal md:col-span-8">
            <p className="kicker">{t("view")}</p>
            <p className="mt-6 font-display text-2xl leading-relaxed text-ink/90 md:text-3xl">
              {d.intro}
            </p>
          </div>
          <aside className="reveal md:col-span-4">
            <div className="rounded-2xl border border-ink/10 bg-white p-7">
              <h3 className="font-display text-xl text-ink">{t("goodToKnow")}</h3>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex justify-between border-b border-ink/10 pb-3">
                  <dt className="text-ink/55">{t("bestTime")}</dt>
                  <dd className="font-semibold text-ink text-right">{d.bestTime}</dd>
                </div>
                <div className="flex justify-between border-b border-ink/10 pb-3">
                  <dt className="text-ink/55">{t("idealTrip")}</dt>
                  <dd className="font-semibold text-ink">{d.idealTrip}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink/55">{t("style")}</dt>
                  <dd className="font-semibold text-ink">{t("styleValue")}</dd>
                </div>
              </dl>
              <a href={waLink(`Hi Alta Vida — I'm interested in a trip to ${d.name}.`)} target="_blank" rel="noopener noreferrer" className="btn-red mt-6 w-full">
                {t("enquireAbout", { name: d.name })}
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="bg-cream pb-24 text-ink">
        <div className="container-x">
          <div className="reveal">
            <p className="kicker">{t("highlightsKicker")}</p>
            <h2 className="mt-5 font-display text-4xl text-ink md:text-5xl">{t("highlightsTitle")}</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {d.highlights.map((h, i) => (
              <div key={h.title} className="reveal flex gap-5 rounded-2xl border border-ink/10 bg-white p-7">
                <span className="font-display text-3xl text-brand-red">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-xl text-ink">{h.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/65">{h.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-ink py-24">
        <div className="container-x">
          <div className="reveal flex items-end justify-between">
            <div>
              <p className="kicker">{t("galleryKicker")}</p>
              <h2 className="mt-5 font-display text-4xl text-cream md:text-5xl">{t("galleryTitle", { name: d.name })}</h2>
            </div>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {d.gallery.map((src, i) => (
              <div
                key={src}
                className={`reveal relative overflow-hidden rounded-2xl ${
                  i === 0 ? "md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto" : "aspect-[4/3]"
                }`}
              >
                <Image src={src} alt={`${d.name} ${i + 1}`} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-[1.4s] hover:scale-110" />
              </div>
            ))}
          </div>
          <div className="reveal mt-10 flex flex-wrap gap-3">
            {d.experiences.map((e) => (
              <span key={e} className="rounded-full border border-white/15 px-4 py-2 text-sm text-cream/80">
                {e}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED TOURS */}
      {related.length > 0 && (
        <section className="bg-cream py-24 text-ink">
          <div className="container-x">
            <div className="reveal">
              <p className="kicker">{t("toursKicker")}</p>
              <h2 className="mt-5 font-display text-4xl text-ink md:text-5xl">{t("toursTitle", { name: d.name })}</h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((t) => (
                <div key={t.slug} className="reveal">
                  <TourCard tour={t} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NEXT DESTINATIONS */}
      <section className="bg-ink py-20">
        <div className="container-x">
          <p className="reveal kicker">{t("keepExploring")}</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/destinations/${o.slug}`} className="group reveal relative aspect-[16/7] overflow-hidden rounded-2xl">
                <Image src={o.card} alt={o.name} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-brand-redSoft">{o.kicker}</p>
                  <h3 className="mt-1 font-display text-3xl text-cream">{o.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
