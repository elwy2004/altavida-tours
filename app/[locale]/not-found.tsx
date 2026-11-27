import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section className="flex min-h-screen items-center justify-center bg-ink">
      <div className="container-x text-center">
        <p className="kicker kicker-center justify-center">{t("kicker")}</p>
        <h1 className="mt-5 font-display text-7xl text-cream">404</h1>
        <p className="mt-4 text-cream/70">{t("text")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-red">{t("home")}</Link>
          <Link href="/tours" className="btn-ghost">{t("browse")}</Link>
        </div>
      </div>
    </section>
  );
}
