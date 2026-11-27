import Image from "next/image";
import { useTranslations } from "next-intl";
import { getMonthlyOffer } from "@/lib/data";
import { waLink } from "@/lib/site";

export default function MonthlyOffer() {
  // Re-resolve on every render so the live site rotates to the new month
  // at midnight on the 1st without needing a redeploy.
  const o = getMonthlyOffer();
  const t = useTranslations("offer");
  return (
    <section className="bg-ink py-16 md:py-20">
      <div className="container-x">
        <div className="reveal relative overflow-hidden rounded-3xl border border-brand-red/30">
          {/* Background image */}
          <Image src={o.image} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />

          <div className="relative z-10 grid gap-8 p-8 md:grid-cols-2 md:items-center md:p-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-red px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.6-5.2 4.6 1.6 6.8L12 17.3 5.8 20.9l1.6-6.8L2.2 8.9l6.9-.6z" /></svg>
                {t("kicker")} · {o.month}
              </span>
              <h2 className="mt-5 font-display text-3xl leading-tight text-cream md:text-4xl">
                {o.headline}
              </h2>
              <p className="mt-4 max-w-lg leading-relaxed text-cream/75">{o.text}</p>

              <ul className="mt-6 space-y-2.5">
                {o.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-cream/85">
                    <svg className="mt-0.5 shrink-0 text-brand-redSoft" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={waLink(`Hello Alta Vida — I'd like to claim the ${o.month} offer (${o.code}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-red"
                >
                  {t("claim")}
                </a>
                <div className="flex items-center gap-2 text-sm text-cream/70">
                  <span className="uppercase tracking-[0.16em] text-cream/45">{t("code")}</span>
                  <span className="rounded-lg border border-dashed border-brand-red/50 bg-brand-red/10 px-3 py-1.5 font-semibold text-brand-redSoft">
                    {o.code}
                  </span>
                </div>
              </div>
            </div>

            {/* Discount medallion — only for months whose offer is a % off */}
            {o.discount && (
            <div className="hidden justify-self-end md:block">
              <div className="flex h-44 w-44 flex-col items-center justify-center rounded-full border border-brand-red/40 bg-ink/60 text-center backdrop-blur-sm">
                <span className="font-display text-6xl leading-none text-brand-redSoft">{o.discount}</span>
                <span className="mt-2 text-[11px] uppercase tracking-[0.2em] text-cream/60">{t("off")}</span>
              </div>
            </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
