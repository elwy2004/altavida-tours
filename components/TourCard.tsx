import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { tourRoute, type Tour } from "@/lib/data";

export default function TourCard({ tour }: { tour: Tour }) {
  const route = tourRoute(tour);
  const t = useTranslations("common");
  return (
    <Link
      href={`/tours/${tour.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-red/40 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={tour.image}
          alt={tour.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-brand-red px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
          {tour.tag}
        </span>
        <span className="absolute bottom-4 left-4 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-cream backdrop-blur-sm">
          {tour.country}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/50">
          <span>{tour.days} {t("days")}</span>
          <span className="h-1 w-1 rounded-full bg-brand-red" />
          <span>{tour.nights} {t("nights")}</span>
        </div>
        <h3 className="mt-3 line-clamp-2 min-h-[3.25rem] font-display text-xl leading-snug text-cream transition-colors group-hover:text-brand-redSoft">
          {tour.title}
        </h3>
        {route && (
          <p className="mt-2 flex items-start gap-1.5 text-xs text-cream/50">
            <svg className="mt-0.5 shrink-0 text-brand-red" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
            <span className="line-clamp-1">{route}</span>
          </p>
        )}
        <p className="mt-2 line-clamp-2 min-h-[2.75rem] text-sm leading-relaxed text-cream/60">
          {tour.summary}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
          {tour.pricing ? (
            <span className="flex flex-col leading-tight">
              <span className="text-[10px] uppercase tracking-[0.18em] text-cream/45">
                {t("from")}
              </span>
              <span className="font-display text-lg text-cream">
                ${tour.pricing.doubleUSD.toLocaleString("en-US")}
                <span className="ml-1 text-[10px] font-normal uppercase tracking-wider text-cream/50">
                  {t("pp")}
                </span>
              </span>
            </span>
          ) : (
            <span className="text-xs uppercase tracking-[0.2em] text-cream/45">
              {t("privateTailorMade")}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-redSoft transition-transform group-hover:translate-x-1">
            {t("view")}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
