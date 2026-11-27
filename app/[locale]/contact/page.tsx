import Image from "next/image";
import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { site, waLink } from "@/lib/site";
import ContactForm from "@/components/ContactForm";
import { hreflangLanguages, ogAlternateLocales, OG_LOCALE } from "@/lib/i18n/hreflang";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "contact" });
  const canonical = params.locale === "en" ? "/contact" : `/${params.locale}/contact`;
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { canonical, languages: hreflangLanguages("/contact") },
    openGraph: {
      title: `${t("metaTitle")} — Alta Vida Tours`,
      description: t("metaDescription"),
      url: canonical,
      locale: OG_LOCALE[params.locale] || "en_US",
      alternateLocale: ogAlternateLocales(params.locale),
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const tp = await getTranslations("pay");

  return (
    <>
      <section className="relative flex min-h-[50vh] items-end overflow-hidden">
        <Image src="/images/dubai-beach.jpg" alt="Dubai coastline" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/55" />
        <div className="container-x relative z-10 pb-14 pt-36">
          <p className="kicker">{t("heroKicker")}</p>
          <h1 className="mt-4 font-display text-5xl font-light text-cream md:text-7xl">
            {t("heroTitle")}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-cream/80">
            {t("heroSubtitle")}
          </p>
        </div>
      </section>

      <section className="bg-cream py-20 text-ink">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="reveal lg:col-span-7">
            <div className="rounded-3xl border border-ink/10 bg-white p-7 md:p-10">
              <h2 className="font-display text-3xl text-ink">{t("formTitle")}</h2>
              <p className="mt-2 text-ink/60">{t("formSubtitle")}</p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>

          <aside className="reveal lg:col-span-5">
            <h2 className="font-display text-3xl text-ink">{t("directTitle")}</h2>
            <p className="mt-2 text-ink/60">{t("directSubtitle")}</p>

            <div className="mt-8 space-y-4">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-5 transition hover:border-brand-red/40">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-red/10 text-brand-red">
                  <svg viewBox="0 0 32 32" width="24" height="24" fill="currentColor"><path d="M16 3.2A12.8 12.8 0 0 0 4.9 22.4L3.2 28.8l6.6-1.7A12.8 12.8 0 1 0 16 3.2zm0 23a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.24-.4A10.6 10.6 0 1 1 16 26.2zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2s-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2s0-.5.1-.7l.5-.5.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.3-.6-.5-.5-.7-.6h-.6c-.2 0-.6.1-.8.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.3c.2.2 2.2 3.4 5.4 4.8.8.3 1.3.5 1.8.6.8.2 1.4.2 2 .1.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5z" /></svg>
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-ink/50">{t("whatsapp")}</div>
                  <div className="font-semibold text-ink">{tp("chatWhatsApp")}</div>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-red/10 text-brand-red">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-ink/50">{t("reservations")}</div>
                  <a href={`tel:${site.reservations.replace(/\s/g, "")}`} className="block font-semibold text-ink hover:text-brand-red">{site.reservations}</a>
                  <div className="mt-2 text-xs uppercase tracking-[0.16em] text-ink/50">{t("sales")}</div>
                  <a href={`tel:${site.sales.replace(/\s/g, "")}`} className="block font-semibold text-ink hover:text-brand-red">{site.sales}</a>
                </div>
              </div>

              <a href={`mailto:${site.email}`} className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-5 transition hover:border-brand-red/40">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-red/10 text-brand-red">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16v16H4z" /><path d="m22 6-10 7L2 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-ink/50">{t("email")}</div>
                  <div className="font-semibold text-ink">{site.email}</div>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-red/10 text-brand-red">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-ink/50">{t("office")}</div>
                  <div className="font-semibold leading-relaxed text-ink">{site.address}</div>
                  <div className="mt-1 text-sm text-ink/55">{site.hours}</div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
