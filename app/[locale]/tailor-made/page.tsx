import Image from "next/image";
import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { site, waLink } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import TailorMadeForm from "@/components/TailorMadeForm";
import { breadcrumbSchema } from "@/lib/seo";
import { hreflangLanguages, ogAlternateLocales, OG_LOCALE } from "@/lib/i18n/hreflang";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "tailorMade" });
  const canonical =
    params.locale === "en" ? "/tailor-made" : `/${params.locale}/tailor-made`;
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { canonical, languages: hreflangLanguages("/tailor-made") },
    openGraph: {
      title: `${t("metaTitle")} — Alta Vida Tours`,
      description: t("metaDescription"),
      url: canonical,
      locale: OG_LOCALE[params.locale] || "en_US",
      alternateLocale: ogAlternateLocales(params.locale),
      images: [{ url: "/images/aswan-felucca.jpg", alt: "Felucca on the Nile" }],
    },
  };
}

export default async function TailorMadePage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("tailorMade");
  const tc = await getTranslations("common");
  const steps = t.raw("steps") as { n: string; title: string; text: string }[];
  const items = t.raw("items") as { title: string; text: string }[];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(
            [
              { name: "Home", path: "/" },
              { name: "Tailor-made", path: "/tailor-made" },
            ],
            locale
          ),
        ]}
      />

      {/* HERO */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden">
        <Image src="/images/aswan-felucca.jpg" alt="Felucca on the Nile at Aswan" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/55" />
        <div className="container-x relative z-10 pb-20 pt-36">
          <p className="kicker">{t("heroKicker")}</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-light leading-[1.05] text-cream md:text-7xl">
            {t("heroTitle")}
            <span className="block italic text-brand-redSoft">{t("heroTitleAccent")}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">
            {t("heroSubtitle")}
          </p>
        </div>
      </section>

      {/* FOUR STEPS */}
      <section className="bg-cream py-24 text-ink">
        <div className="container-x">
          <div className="reveal max-w-2xl">
            <p className="kicker">{t("sectionKicker")}</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-ink md:text-5xl">
              {t("sectionTitle")}
            </h2>
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {steps.map((s) => (
              <div key={s.n} className="reveal flex gap-6">
                <span className="font-display text-5xl text-brand-red/70">{s.n}</span>
                <div>
                  <h3 className="font-display text-2xl text-ink">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/65">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE TAILOR */}
      <section className="bg-ink py-24">
        <div className="container-x">
          <div className="reveal max-w-2xl">
            <p className="kicker">{t("whatKicker")}</p>
            <h2 className="mt-5 font-display text-4xl text-cream md:text-5xl">{t("whatTitle")}</h2>
          </div>
          <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => (
              <div key={it.title} className="reveal border-t border-white/10 pt-6">
                <h3 className="font-display text-2xl text-cream">{it.title}</h3>
                <p className="mt-3 leading-relaxed text-cream/70">{it.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="bg-cream py-24 text-ink">
        <div className="container-x grid gap-14 md:grid-cols-12 md:items-center">
          <div className="reveal md:col-span-7">
            <p className="kicker">{t("whyKicker")}</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-ink md:text-5xl">
              {t("whyTitle")}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/70">{t("whyText")}</p>
          </div>
          <div className="reveal md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image src="/images/jordan-wadirum.jpg" alt="Wadi Rum at sunset" fill sizes="(max-width:768px) 100vw, 40vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section id="plan" className="scroll-mt-24 bg-cream py-24 text-ink">
        <div className="container-x">
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="kicker kicker-center justify-center">{t("formKicker")}</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-ink md:text-5xl">
              {t("formTitle")}
            </h2>
            <p className="mt-5 text-ink/65">{t("formSubtitle")}</p>
          </div>
          <div className="reveal mx-auto mt-10 max-w-2xl rounded-3xl border border-ink/10 bg-white p-7 md:p-10">
            <TailorMadeForm />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-24">
        <div className="container-x reveal text-center">
          <p className="kicker kicker-center justify-center">{t("ctaKicker")}</p>
          <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl text-cream md:text-5xl">
            {t("ctaTitle")}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-cream/70">{t("ctaText")}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a href="#plan" className="btn-red">{t("ctaButton")}</a>
            <a href={waLink(`Hello Alta Vida — I'd like a tailor-made proposal.`)} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              {t("ctaChat")}
            </a>
          </div>
          <p className="mt-6 text-sm text-cream/50">{site.phone}</p>
        </div>
      </section>
    </>
  );
}
