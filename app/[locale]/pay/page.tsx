import Image from "next/image";
import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import PayForm from "@/components/PayForm";
import PayInitTracker from "@/components/PayInitTracker";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "pay" });
  return {
    title: t("metaTitle"),
    description: t("intro"),
    robots: { index: false, follow: false },
  };
}

export default async function PayPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: { amount?: string; ref?: string; title?: string; currency?: string };
}) {
  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("pay");

  const amount = searchParams.amount?.trim();
  const currency = (searchParams.currency || "USD").toUpperCase().slice(0, 3);

  return (
    <>
      <PayInitTracker amount={amount} ref={searchParams.ref?.trim()} />
      <section className="relative flex min-h-[38vh] items-end overflow-hidden">
        <Image src="/images/egypt-jordan-dubai.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/50" />
        <div className="container-x relative z-10 pb-12 pt-32">
          <p className="kicker">{t("heroKicker")}</p>
          <h1 className="mt-4 font-display text-4xl font-light text-cream md:text-6xl">
            {t("heroTitle")}
          </h1>
        </div>
      </section>

      <section className="bg-cream py-16 text-ink md:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl">
            <p className="text-ink/65">{t("intro")}</p>
            <div className="mt-8 rounded-3xl border border-ink/10 bg-white p-7 md:p-10">
              <PayForm
                initialAmount={amount}
                initialRef={searchParams.ref?.trim()}
                initialTitle={searchParams.title?.trim()}
                currency={currency}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
