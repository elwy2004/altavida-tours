"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { waLink } from "@/lib/site";
import { trackEvent, readUTMs, formatUTMs } from "@/lib/pixel";
import PrivacyNote from "./PrivacyNote";

/**
 * Tailor-made enquiry form — fields the user asked for:
 *   name · phone · email · sightseeings · preferred dates · number of persons
 *
 * POSTs to /api/lead with source="Tailor-made form". The server route maps the
 * payload into the Treasure Egypt TMS as a traveler-file; `sightseeings` and
 * `dates` are folded into the lead's notes field.
 *
 * On any failure, falls back to opening a prefilled WhatsApp message so the
 * enquiry still reaches the planner.
 */

type Status = "idle" | "submitting" | "success" | "error";

export default function TailorMadeForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const t = useTranslations("form");
  const tc = useTranslations("common");
  const ttm = useTranslations("tailorMade");

  function buildWhatsApp(f: FormData) {
    return waLink(
      [
        `Tailor-made enquiry via altavidatours.com`,
        `— Name: ${f.get("name")}`,
        `— Phone: ${f.get("phone") || "—"}`,
        `— Email: ${f.get("email")}`,
        `— Travellers: ${f.get("travellers")}`,
        `— Preferred dates: ${f.get("dates") || "flexible"}`,
        `— Sights wanted: ${f.get("sightseeings") || "—"}`,
      ].join("\n")
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);

    // Honeypot — bots fill hidden fields; silently pretend success.
    if (f.get("botcheck")) {
      setStatus("success");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    const utmSummary = formatUTMs();
    const sights = String(f.get("sightseeings") || "").trim();
    const notesBody = sights ? `Sights wanted: ${sights}` : "";
    const payload = {
      source: "Tailor-made form",
      name: f.get("name"),
      email: f.get("email"),
      phone: f.get("phone") || "",
      travellers: f.get("travellers"),
      dates: f.get("dates") || "flexible",
      message: [notesBody, utmSummary ? `[attribution: ${utmSummary}]` : ""]
        .filter(Boolean)
        .join("\n\n"),
      utm: readUTMs(),
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({ success: false }));
      if (res.ok && data.success) {
        trackEvent("Lead", {
          content_name: "Tailor-made",
          content_category: "tailor-made-enquiry",
        });
        setStatus("success");
        form.reset();
      } else {
        trackEvent("Contact", {
          content_name: "Tailor-made (WhatsApp fallback)",
        });
        window.open(buildWhatsApp(f), "_blank", "noopener,noreferrer");
        setStatus("success");
      }
    } catch {
      trackEvent("Contact", {
        content_name: "Tailor-made (WhatsApp fallback)",
      });
      window.open(buildWhatsApp(f), "_blank", "noopener,noreferrer");
      setStatus("success");
    }
  }

  const field =
    "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder-ink/40 outline-none transition focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 disabled:opacity-60";
  const label = "mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink/60";
  const busy = status === "submitting";

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-brand-red/20 bg-brand-red/5 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-red text-white">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mt-5 font-display text-2xl text-ink">{t("successTitle")}</h3>
        <p className="mt-3 text-ink/65">{t("successText")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      {/* honeypot — hidden from humans, filled by bots */}
      <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className={label} htmlFor="tm-name">{t("fullName")}</label>
          <input id="tm-name" name="name" required type="text" autoComplete="name" className={field} disabled={busy} />
        </div>
        <div>
          <label className={label} htmlFor="tm-phone">{t("phone")}</label>
          <input id="tm-phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 123 4567" className={field} disabled={busy} />
        </div>
      </div>

      <div>
        <label className={label} htmlFor="tm-email">{t("email")}</label>
        <input id="tm-email" name="email" required type="email" autoComplete="email" className={field} disabled={busy} />
      </div>

      <div>
        <label className={label} htmlFor="tm-sights">{t("sightseeings")}</label>
        <textarea
          id="tm-sights"
          name="sightseeings"
          rows={3}
          placeholder={t("sightseeingsPlaceholder")}
          className={field}
          disabled={busy}
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className={label} htmlFor="tm-dates">{t("dates")}</label>
          <input id="tm-dates" name="dates" type="text" placeholder={t("datesPlaceholder")} className={field} disabled={busy} />
        </div>
        <div>
          <label className={label} htmlFor="tm-travellers">{t("travellers")}</label>
          <input id="tm-travellers" name="travellers" type="number" min={1} max={20} defaultValue={2} className={field} disabled={busy} />
        </div>
      </div>

      {errorMsg && <p className="text-sm text-red-600">{errorMsg}</p>}

      <button type="submit" disabled={busy} className="btn-red mt-2 w-full justify-center">
        {busy ? t("sending") : t("requestProposal")}
      </button>
      <PrivacyNote />
      <p className="text-center text-xs text-ink/50">{tc("privateTailorMade")}</p>
    </form>
  );
}
