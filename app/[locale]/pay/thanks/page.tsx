import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { site, waLink } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "pay" });
  return {
    title: t("thanksMetaTitle"),
    robots: { index: false, follow: false },
  };
}

export default async function PayThanksPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("pay");

  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-ink py-24">
      <div className="container-x max-w-xl text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-red text-white">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <h1 className="mt-6 font-display text-4xl text-cream md:text-5xl">{t("thanksTitle")}</h1>
        <p className="mt-4 leading-relaxed text-cream/70">{t("thanksText")}</p>
        <p className="mt-2 text-sm text-cream/50">{t("thanksHelp", { email: site.email })}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-red">{t("backHome")}</Link>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            {t("chatWhatsApp")}
          </a>
        </div>
      </div>
    </section>
  );
}
