"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

/**
 * Visible on-page FAQ section. Answers must appear rendered on the page for
 * Google to serve the FAQPage rich result — the same catalog keys drive the
 * FAQPage JSON-LD emitted alongside this component.
 */
export default function FAQ() {
  const t = useTranslations("faq");
  const items = t.raw("items") as { q: string; a: string }[];
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 bg-ink py-24" aria-labelledby="faq-heading">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <header className="reveal md:col-span-4">
          <p className="kicker">{t("kicker")}</p>
          <h2 id="faq-heading" className="mt-5 font-display text-4xl leading-tight text-cream md:text-5xl">
            {t("title")}
          </h2>
        </header>

        <div className="reveal md:col-span-8">
          <ul className="divide-y divide-cream/10 border-t border-b border-cream/10">
            {items.map((it, i) => {
              const isOpen = open === i;
              return (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    className="flex w-full items-start justify-between gap-6 py-6 text-left transition hover:text-brand-redSoft"
                  >
                    <span className="font-display text-xl text-cream md:text-2xl">{it.q}</span>
                    <span
                      className={`mt-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cream/30 text-cream transition-transform ${isOpen ? "rotate-45" : ""}`}
                      aria-hidden="true"
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 1v10M1 6h10" strokeLinecap="round" /></svg>
                    </span>
                  </button>
                  {/*
                    Always render the answer text (visually collapsed) so it's
                    present in the DOM for search engines — required for the
                    FAQPage rich result to be eligible.
                  */}
                  <div
                    id={`faq-a-${i}`}
                    className={`grid overflow-hidden text-cream/70 transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="min-h-0">
                      <p className="pb-6 pr-10 leading-relaxed">{it.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
