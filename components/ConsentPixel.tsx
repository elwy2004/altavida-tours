"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CONSENT_EVENT, readConsent, writeConsent, type Consent } from "@/lib/consent";
import { loadPixel, revokePixel } from "@/lib/pixel";

type GeoResponse = { required?: boolean };

/**
 * Loads the Meta Pixel only when allowed: after "Accept", or straight away for
 * visitors outside the UK/EU/EEA/CH (per /api/geo). Opt-in visitors see the
 * banner until they choose; "Cookie settings" in the footer reopens it.
 */
export default function ConsentPixel({ pixelId }: { pixelId: string }) {
  const t = useTranslations("consent");
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const stored = readConsent();
    if (stored === "granted") loadPixel(pixelId);
    if (!stored) {
      fetch("/api/geo")
        .then((r) => (r.ok ? (r.json() as Promise<GeoResponse>) : { required: true }))
        .catch((): GeoResponse => ({ required: true }))
        .then(({ required }) => (required === false ? loadPixel(pixelId) : setShowBanner(true)));
    }

    const onChange = (e: Event) => {
      const value = (e as CustomEvent<Consent | null>).detail;
      if (value === null) setShowBanner(true);
    };
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, [pixelId]);

  const choose = (value: Consent) => {
    writeConsent(value);
    if (value === "granted") loadPixel(pixelId);
    else revokePixel();
    setShowBanner(false);
  };

  if (!showBanner) return null;
  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={t("settings")}
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-2xl rounded-2xl border border-white/10 bg-ink/95 p-5 text-cream shadow-2xl backdrop-blur md:bottom-6 md:p-6"
    >
      <p className="text-sm leading-relaxed text-cream/85">
        {t("text")}{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-white">
          {t("privacy")}
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => choose("granted")} className="btn-red flex-1 basis-0 justify-center py-3 text-xs">
          {t("accept")}
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="flex-1 basis-0 rounded-full border border-cream/40 py-3 text-xs font-semibold text-cream transition hover:border-cream hover:bg-white/5"
        >
          {t("decline")}
        </button>
      </div>
    </div>
  );
}
