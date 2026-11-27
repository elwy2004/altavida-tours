"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { waLink } from "@/lib/site";
import { trackEvent, readUTMs, formatUTMs } from "@/lib/pixel";
import PrivacyNote from "./PrivacyNote";

const countries = ["Egypt", "Jordan", "Dubai", "Egypt + Jordan", "All three"];
const budgetKeys = ["comfort", "premium", "luxury", "ultra"] as const;

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const t = useTranslations("form");
  const ts = useTranslations("styleOptions");
  const tc = useTranslations("common");

  function buildWhatsApp(f: FormData) {
    return waLink(
      [
        `New enquiry via altavidatours.com`,
        `— Name: ${f.get("name")}`,
        `— Email: ${f.get("email")}`,
        `— Destination: ${f.get("destination")}`,
        `— Travellers: ${f.get("travellers")}`,
        `— Approx. dates: ${f.get("dates") || "flexible"}`,
        `— Travel style: ${f.get("budget")}`,
        ``,
        `${f.get("message")}`,
      ].join("\n")
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);

    // Honeypot — if filled, it's a bot; silently succeed.
    if (f.get("botcheck")) {
      setStatus("success");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    const utmSummary = formatUTMs();
    const payload = {
      source: "Contact form",
      name: f.get("name"),
      email: f.get("email"),
      destination: f.get("destination"),
      travellers: f.get("travellers"),
      dates: f.get("dates") || "flexible",
      style: f.get("budget"),
      message: utmSummary
        ? `${f.get("message")}\n\n[attribution: ${utmSummary}]`
        : f.get("message"),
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
        trackEvent("Lead", { content_name: "Contact form", content_category: "enquiry" });
        setStatus("success");
        form.reset();
      } else {
        // Capture failed → fall back to WhatsApp so no enquiry is lost.
        trackEvent("Contact", { content_name: "Contact form (WhatsApp fallback)" });
        window.open(buildWhatsApp(f), "_blank", "noopener,noreferrer");
        setStatus("success");
      }
    } catch {
      trackEvent("Contact", { content_name: "Contact form (WhatsApp fallback)" });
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
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <h3 className="mt-5 font-display text-2xl text-ink">{t("successTitle")}</h3>
        <p className="mt-3 text-ink/65">{t("successText")}</p>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-red mt-6">
          {tc("chatWhatsapp")}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      {/* Honeypot (hidden from humans) */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="name">{t("fullName")}</label>
          <input id="name" name="name" required disabled={busy} className={field} placeholder="Jane Traveller" />
        </div>
        <div>
          <label className={label} htmlFor="email">{t("email")}</label>
          <input id="email" name="email" type="email" required disabled={busy} className={field} placeholder="jane@email.com" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="destination">{t("destination")}</label>
          <select id="destination" name="destination" disabled={busy} className={field} defaultValue="All three">
            {countries.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="travellers">{t("travellers")}</label>
          <input id="travellers" name="travellers" type="number" min={1} defaultValue={2} disabled={busy} className={field} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="dates">{t("dates")}</label>
          <input id="dates" name="dates" disabled={busy} className={field} placeholder={t("datesPlaceholder")} />
        </div>
        <div>
          <label className={label} htmlFor="budget">{t("travelStyle")}</label>
          <select id="budget" name="budget" disabled={busy} className={field} defaultValue="premium">
            {budgetKeys.map((b) => <option key={b} value={b}>{ts(b)}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className={label} htmlFor="message">{t("message")}</label>
        <textarea id="message" name="message" rows={4} disabled={busy} className={field} placeholder={t("messagePlaceholder")} />
      </div>

      <button type="submit" disabled={busy} className="btn-red w-full disabled:opacity-70 sm:w-auto">
        {busy ? (
          <>
            <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 12a9 9 0 1 1-6.2-8.6" strokeLinecap="round" /></svg>
            {t("sending")}
          </>
        ) : (
          t("sendEnquiry")
        )}
      </button>
      <PrivacyNote />

      {status === "error" && (
        <p className="rounded-xl bg-brand-red/10 px-4 py-3 text-sm text-brand-redDeep">
          {errorMsg}{" "}
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
            {t("whatsappFallback")}
          </a>
        </p>
      )}
    </form>
  );
}
