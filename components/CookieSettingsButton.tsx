"use client";

import { useTranslations } from "next-intl";
import { resetConsent } from "@/lib/consent";

/** Footer link that reopens the cookie banner so visitors can change their choice. */
export default function CookieSettingsButton() {
  const t = useTranslations("consent");
  return (
    <button type="button" onClick={resetConsent} className="link-underline hover:text-white">
      {t("settings")}
    </button>
  );
}
