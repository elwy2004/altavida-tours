"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export default function PayForm({
  initialAmount,
  initialRef,
  initialTitle,
  currency = "USD",
}: {
  initialAmount?: string;
  initialRef?: string;
  initialTitle?: string;
  currency?: string;
}) {
  const amountLocked = !!initialAmount;
  const [amount, setAmount] = useState(initialAmount || "");
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const t = useTranslations("pay");
  const tf = useTranslations("form");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus("submitting");
    setErrorMsg("");

    const payload = {
      name: f.get("name"),
      email: f.get("email"),
      amount: amount || f.get("amount"),
      currency,
      title: initialTitle || "Alta Vida Tours booking",
      reference: initialRef || f.get("reference") || "",
    };

    try {
      const res = await fetch("/api/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({ success: false }));
      if (res.ok && data.success && data.checkoutUrl) {
        window.location.href = data.checkoutUrl; // hand off to hosted checkout
        return;
      }
      setStatus("error");
      setErrorMsg(tf("errorGeneric"));
    } catch {
      setStatus("error");
      setErrorMsg(tf("errorNetwork"));
    }
  }

  const field =
    "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder-ink/40 outline-none transition focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 disabled:opacity-60";
  const label = "mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink/60";
  const busy = status === "submitting";

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      {(initialTitle || initialRef || amountLocked) && (
        <div className="rounded-xl border border-ink/10 bg-cream p-5">
          {initialTitle && <div className="font-display text-lg text-ink">{initialTitle}</div>}
          {initialRef && (
            <div className="mt-1 text-sm text-ink/55">{t("reference")}: {initialRef}</div>
          )}
          {amountLocked && (
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-sm text-ink/55">{t("amountDue")}</span>
              <span className="font-display text-3xl text-ink">
                {currency} {amount}
              </span>
            </div>
          )}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="p-name">{tf("fullName")}</label>
          <input id="p-name" name="name" required disabled={busy} className={field} placeholder="Jane Traveller" />
        </div>
        <div>
          <label className={label} htmlFor="p-email">{tf("email")}</label>
          <input id="p-email" name="email" type="email" required disabled={busy} className={field} placeholder="jane@email.com" />
        </div>
      </div>

      {!amountLocked && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="p-amount">{t("amountLabel", { currency })}</label>
            <input
              id="p-amount" name="amount" inputMode="decimal" required disabled={busy}
              value={amount} onChange={(e) => setAmount(e.target.value)}
              className={field} placeholder="e.g. 500.00"
            />
          </div>
          <div>
            <label className={label} htmlFor="p-ref">{t("bookingRef")}</label>
            <input id="p-ref" name="reference" disabled={busy} className={field} placeholder={t("bookingRefPlaceholder")} />
          </div>
        </div>
      )}

      <button type="submit" disabled={busy} className="btn-red w-full disabled:opacity-70 sm:w-auto">
        {busy ? (
          <>
            <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 12a9 9 0 1 1-6.2-8.6" strokeLinecap="round" /></svg>
            {t("redirecting")}
          </>
        ) : (
          t("paySecurely")
        )}
      </button>

      {status === "error" && (
        <p className="rounded-xl bg-brand-red/10 px-4 py-3 text-sm text-brand-redDeep">{errorMsg}</p>
      )}

      <p className="text-center text-[11px] leading-relaxed text-ink/45">
        {t("secureNote")}
      </p>
    </form>
  );
}
