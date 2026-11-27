"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

export default function TourFinder() {
  const router = useRouter();
  const t = useTranslations("common");
  const [country, setCountry] = useState("");
  const [nights, setNights] = useState("");

  function findTours(e: React.FormEvent) {
    e.preventDefault();
    const query: Record<string, string> = {};
    if (country) query.country = country;
    if (nights) query.nights = nights;
    router.push({ pathname: "/tours", query });
  }

  const select =
    "w-full appearance-none rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-red focus:ring-2 focus:ring-brand-red/20";
  const label = "mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/50";

  return (
    <form
      onSubmit={findTours}
      className="grid gap-3 rounded-2xl bg-cream/95 p-4 shadow-2xl backdrop-blur sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:gap-4 sm:p-5"
    >
      <div>
        <label className={label} htmlFor="tf-country">{t("destination")}</label>
        <select id="tf-country" value={country} onChange={(e) => setCountry(e.target.value)} className={select}>
          <option value="">{t("anyDestination")}</option>
          <option value="egypt">Egypt</option>
          <option value="jordan">Jordan</option>
          <option value="dubai">Dubai</option>
        </select>
      </div>
      <div>
        <label className={label} htmlFor="tf-nights">{t("duration")}</label>
        <select id="tf-nights" value={nights} onChange={(e) => setNights(e.target.value)} className={select}>
          <option value="">{t("anyLength")}</option>
          <option value="short">{t("nightsShort")}</option>
          <option value="mid">{t("nightsMid")}</option>
          <option value="long">{t("nightsLong")}</option>
        </select>
      </div>
      <button type="submit" className="btn-red h-[46px] w-full sm:w-auto">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" strokeLinecap="round" /></svg>
        {t("findTours")}
      </button>
    </form>
  );
}
