import { useTranslations } from "next-intl";
import { site } from "@/lib/site";

const icons: React.ReactNode[] = [
  <path key="a" d="M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM8.5 13.5 7 22l5-3 5 3-1.5-8.5" strokeLinecap="round" strokeLinejoin="round" />,
  <g key="b"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" strokeLinecap="round" /></g>,
  <g key="c"><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" strokeLinecap="round" /></g>,
  <g key="d"><path d="M4 13a8 8 0 0 1 16 0" strokeLinecap="round" /><rect x="2" y="13" width="4" height="7" rx="1.5" /><rect x="18" y="13" width="4" height="7" rx="1.5" /><path d="M20 20a4 4 0 0 1-4 3h-2" strokeLinecap="round" /></g>,
];

export default function TrustStrip() {
  const t = useTranslations("trust");
  const items = [
    { stat: t("years"), label: t("yearsLabel") },
    { stat: t("countries"), label: t("countriesLabel") },
    { stat: t("private"), label: t("privateLabel") },
    { stat: t("support"), label: t("supportLabel") },
  ];
  return (
    <section className="border-y border-white/10 bg-ink-soft">
      <div className="container-x py-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {items.map((it, i) => (
            <div key={it.stat} className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-red/30 text-brand-redSoft">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  {icons[i]}
                </svg>
              </span>
              <span className="leading-tight">
                <span className="block font-display text-lg text-cream">{it.stat}</span>
                <span className="block text-xs text-cream/55">{it.label}</span>
              </span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-[11px] uppercase tracking-[0.24em] text-cream/40">
          {site.poweredBy}
        </p>
      </div>
    </section>
  );
}
