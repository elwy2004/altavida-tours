import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { locales, type Locale } from "@/i18n/routing";
import { tours } from "@/lib/data";
import { getTourL, getToursL } from "@/lib/i18n/content";
import { waLink, depositLink } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import BookingForm from "@/components/BookingForm";
import TourViewTracker from "@/components/TourViewTracker";
import { tourSchema, breadcrumbSchema } from "@/lib/seo";
import { hreflangLanguages, ogAlternateLocales, OG_LOCALE } from "@/lib/i18n/hreflang";

export function generateStaticParams() {
  return locales.flatMap((locale) => tours.map((t) => ({ locale, slug: t.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const t = getTourL(params.slug, params.locale as Locale);
  if (!t) return {};
  const td = await getTranslations({ locale: params.locale, namespace: "tourDetail" });
  const title = td("metaTitle", { title: t.title, days: t.days, country: t.country });
  const canonical =
    params.locale === "en" ? `/tours/${t.slug}` : `/${params.locale}/tours/${t.slug}`;
  return {
    title,
    description: t.summary,
    alternates: { canonical, languages: hreflangLanguages(`/tours/${t.slug}`) },
    openGraph: {
      type: "article",
      title,
      description: t.summary,
      url: canonical,
      locale: OG_LOCALE[params.locale] || "en_US",
      alternateLocale: ogAlternateLocales(params.locale),
      images: [{ url: t.image, alt: t.title }],
    },
    twitter: { card: "summary_large_image", title, description: t.summary, images: [t.image] },
  };
}

export default async function TourPage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const t = getTourL(params.slug, locale);
  if (!t) notFound();

  const td = await getTranslations("tourDetail");
  const tc = await getTranslations("common");

  const all = getToursL(locale);
  const more = all
    .filter((x) => x.slug !== t.slug && x.country === t.country)
    .concat(all.filter((x) => x.slug !== t.slug && x.country !== t.country))
    .slice(0, 3);

  return (
    <>
      <TourViewTracker
        slug={t.slug}
        title={t.title}
        country={t.country}
        priceUSD={t.pricing?.doubleUSD}
      />
      <JsonLd
        data={[
          tourSchema(t, locale),
          breadcrumbSchema(
            [
              { name: "Home", path: "/" },
              { name: "Tour Packages", path: "/tours" },
              { name: t.title, path: `/tours/${t.slug}` },
            ],
            locale
          ),
        ]}
      />

      {/* HERO */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden">
        {t.heroVideo ? (
          <video
            src={t.heroVideo}
            poster={t.image}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={t.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <Image src={t.image} alt={t.title} fill priority sizes="100vw" className="object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/55" />
        <div className="container-x relative z-10 pb-16 pt-36">
          <Link href="/tours" className="mb-6 inline-flex items-center gap-2 text-sm text-cream/70 hover:text-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M11 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {td("allPackages")}
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-brand-red px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">{t.tag}</span>
            <span className="rounded-full bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-cream backdrop-blur-sm">{t.country}</span>
            <span className="rounded-full bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-cream backdrop-blur-sm">{t.days} {tc("days")} / {t.nights} {tc("nights")}</span>
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-light text-cream md:text-6xl">{t.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/80">{t.summary}</p>
        </div>
      </section>

      {/* BODY */}
      <section className="bg-cream py-20 text-ink">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="reveal">
              <p className="kicker">{td("dayByDay")}</p>
              <h2 className="mt-5 font-display text-4xl text-ink">{td("itinerary")}</h2>
            </div>
            <ol className="mt-10 space-y-8">
              {t.itinerary.map((step, i) => (
                <li key={i} className="reveal relative flex gap-6 pl-2">
                  <div className="flex flex-col items-center">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-red font-display text-base text-white">{i + 1}</span>
                    {i < t.itinerary.length - 1 && <span className="mt-1 w-px flex-1 bg-ink/15" />}
                  </div>
                  <div className="pb-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">{step.day}</p>
                    <h3 className="mt-1 font-display text-2xl text-ink">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink/65">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:col-span-4">
            <div className="reveal sticky top-24 rounded-2xl border border-ink/10 bg-white p-7 shadow-sm">
              <h3 className="font-display text-2xl text-ink">{td("bookThisTour")}</h3>
              <p className="mt-1 text-sm text-ink/55">{td("bookSubtitle")}</p>

              {t.pricing && (
                <div className="mt-6 rounded-xl bg-brand-red/5 p-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs uppercase tracking-[0.16em] text-ink/55">{td("priceFrom")}</span>
                    <span className="font-display text-3xl font-medium text-brand-red">${t.pricing.doubleUSD.toLocaleString("en-US")}</span>
                  </div>
                  <p className="mt-1 text-xs text-ink/55">{td("perPersonDouble")}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-ink/50">{td("category")}</p>
                  <p className="text-sm font-semibold text-ink">{t.pricing.category}</p>
                </div>
              )}

              <dl className="mt-6 space-y-3 border-y border-ink/10 py-5 text-sm">
                <div className="flex justify-between"><dt className="text-ink/55">{td("duration")}</dt><dd className="font-semibold">{t.days} {tc("days")} / {t.nights} {tc("nights")}</dd></div>
                <div className="flex justify-between"><dt className="text-ink/55">{td("destination")}</dt><dd className="font-semibold">{t.country}</dd></div>
                <div className="flex justify-between"><dt className="text-ink/55">{td("style")}</dt><dd className="font-semibold">{td("styleValue")}</dd></div>
              </dl>

              <h4 className="mt-6 font-display text-lg text-ink">{td("whatsIncluded")}</h4>
              <ul className="mt-3 space-y-2 text-sm text-ink/70">
                {t.includes.map((inc) => (
                  <li key={inc} className="flex gap-2.5">
                    <svg className="mt-0.5 shrink-0 text-brand-red" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {inc}
                  </li>
                ))}
              </ul>

              <a href="#book" className="btn-red mt-7 w-full">{tc("bookThisTour")}</a>
              <Link href={depositLink(t.title, t.slug)} className="btn-dark mt-3 w-full">{tc("payDeposit")}</Link>
              <a href={waLink(`Hi Alta Vida — I'd like to book or customise "${t.title}".`)} target="_blank" rel="noopener noreferrer" className="mt-3 block text-center text-sm font-semibold text-brand-red hover:text-brand-redDeep">
                {tc("enquireWhatsapp")}
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section id="book" className="scroll-mt-24 bg-ink py-20">
        <div className="container-x">
          <div className="reveal mx-auto max-w-3xl">
            <div className="text-center">
              <p className="kicker kicker-center justify-center">{td("reserveKicker")}</p>
              <h2 className="mt-5 font-display text-4xl text-cream md:text-5xl">{td("reserveTitle")}</h2>
              <p className="mx-auto mt-4 max-w-xl text-cream/70">
                <span className="text-brand-redSoft">{t.title}</span> — {td("reserveText")}
              </p>
            </div>
            <div className="mt-10 rounded-3xl border border-white/10 bg-cream p-7 text-ink md:p-10">
              <BookingForm tourTitle={t.title} />
            </div>
          </div>
        </div>
      </section>

      {/* MORE */}
      <section className="bg-ink py-20">
        <div className="container-x">
          <p className="reveal kicker">{td("moreTours")}</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((m) => (
              <Link key={m.slug} href={`/tours/${m.slug}`} className="group reveal relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={m.image} alt={m.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-brand-redSoft">{m.country}</p>
                  <h3 className="mt-1 font-display text-xl text-cream">{m.title}</h3>
                  <p className="mt-1 text-sm text-cream/60">{m.days} {tc("days")} / {m.nights} {tc("nights")}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
