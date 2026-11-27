"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/** One-line data notice shown under every enquiry form, linking to /privacy. */
export default function PrivacyNote() {
  const tc = useTranslations("common");
  return (
    <p className="text-xs leading-relaxed text-ink/50">
      {tc.rich("privacyNote", {
        link: (chunks) => (
          <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
            {chunks}
          </Link>
        ),
      })}
    </p>
  );
}
