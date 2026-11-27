import Image from "next/image";
import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { site, waLink } from "@/lib/site";
import { hreflangLanguages, ogAlternateLocales, OG_LOCALE } from "@/lib/i18n/hreflang";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "about" });
  const canonical = params.locale === "en" ? "/about" : `/${params.locale}/about`;
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { canonical, languages: hreflangLanguages("/about") },
    openGraph: {
      title: `${t("metaTitle")} — Alta Vida Tours`,
      description: t("metaDescription"),
      url: canonical,
      locale: OG_LOCALE[params.locale] || "en_US",
      alternateLocale: ogAlternateLocales(params.locale),
      images: [{ url: "/images/team-grand-nile-tower.jpg", alt: "The Alta Vida Tours team at the Grand Nile Tower, Cairo" }],
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const values = t.raw("values") as { title: string; text: string }[];

  const stats: [string, string][] = [
    ["20+", t("statsYears")],
    ["3", t("statsCountries")],
    ["24/7", t("statsSupport")],
  ];

  return (
    <>
      <section className="relative flex min-h-[88vh] items-end overflow-hidden">
        <Image
          src="/images/team-grand-nile-tower.jpg"
          alt="The Alta Vida Tours team at the Grand Nile Tower, Cairo"
          fill
          priority
          sizes="100vw"
          /* object-center keeps the faces in the visible frame instead of cropping them off. */
          className="object-cover object-center"
        />
        {/* Gradient darkens only the bottom band where the hero copy sits, leaving the team faces in the middle untouched. */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
        <div className="container-x relative z-10 pb-14">
          <p className="kicker">{t("heroKicker")}</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-light text-cream md:text-7xl">
            {t("heroTitle")}
          </h1>
        </div>
      </section>

      <section className="bg-cream py-24 text-ink">
        <div className="container-x grid gap-14 md:grid-cols-12 md:items-center">
          <div className="reveal md:col-span-7">
            <p className="kicker">{t("houseKicker")}</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-ink md:text-5xl">
              {t("houseTitle")}
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/70">
              <p>{t("houseBody1")}</p>
              <p>{t("houseBody2")}</p>
              <p>{t("houseBody3")}</p>
            </div>
          </div>
          <div className="reveal md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image src="/images/jordan-wadirum.jpg" alt="Wadi Rum" fill sizes="(max-width:768px) 100vw, 40vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-24">
        <div className="container-x">
          <div className="reveal max-w-2xl">
            <p className="kicker">{t("valuesKicker")}</p>
            <h2 className="mt-5 font-display text-4xl text-cream md:text-5xl">{t("valuesTitle")}</h2>
          </div>
          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {values.map((v, i) => (
              <div key={v.title} className="reveal flex gap-6">
                <span className="font-display text-5xl text-brand-red/80">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl text-cream">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-cream/70">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 text-ink">
        <div className="container-x grid gap-6 sm:grid-cols-3">
          {stats.map(([n, l]) => (
            <div key={l} className="reveal rounded-2xl border border-ink/10 bg-white p-8 text-center">
              <div className="font-display text-5xl text-brand-red">{n}</div>
              <div className="mt-2 text-sm text-ink/60">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink py-24">
        <div className="container-x reveal text-center">
          <h2 className="mx-auto max-w-2xl font-display text-4xl text-cream md:text-5xl">
            {t("ctaTitle")}
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-red">{t("startPlanning")}</Link>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost">{site.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
