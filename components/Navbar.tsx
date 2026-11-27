"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { locales, localeNames, type Locale } from "@/i18n/routing";
import { waLink } from "@/lib/site";
import { destinations } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("nav");

  const nav = [
    { href: "/", label: t("home") },
    {
      href: "/destinations",
      label: t("destinations"),
      children: [
        { href: "/destinations", label: t("allDestinations") },
        ...destinations.map((d) => ({ href: `/destinations/${d.slug}`, label: d.name })),
      ],
    },
    {
      href: "/tours",
      label: t("tourPackages"),
      children: [
        { href: "/tours", label: t("allTourPackages") },
        ...destinations.map((d) => ({ href: `/tours#${d.slug}`, label: d.name })),
      ],
    },
    { href: "/tailor-made", label: t("tailorMade") },
    { href: "/#faq", label: t("faq") },
    { href: "/about", label: t("about") },
    { href: "/contact", label: t("contact") },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/90 backdrop-blur-md shadow-[0_1px_0_rgba(255,255,255,0.06)]"
          : "bg-gradient-to-b from-black/60 to-transparent"
      }`}
    >
      <nav className="container-x flex h-[76px] items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-white/20">
            <Image src="/images/logo.jpg" alt="Alta Vida Tours" fill sizes="44px" className="object-cover" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-lg font-medium tracking-wide text-cream">ALTA VIDA</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.34em] text-brand-redSoft">Tours</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            if (item.children) {
              return (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 text-sm font-medium tracking-wide transition-colors ${
                      active ? "text-brand-redSoft" : "text-cream/85 group-hover:text-white"
                    }`}
                  >
                    {item.label}
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mt-0.5 transition-transform duration-300 group-hover:rotate-180">
                      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="min-w-[220px] overflow-hidden rounded-2xl border border-white/10 bg-ink/95 p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md">
                      {item.children.map((child) => (
                        <Link
                          key={child.href + child.label}
                          href={child.href}
                          className="block rounded-xl px-4 py-2.5 text-sm text-cream/80 transition-colors hover:bg-white/5 hover:text-white"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`link-underline text-sm font-medium tracking-wide transition-colors ${
                  active ? "text-brand-redSoft" : "text-cream/85 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          {/* Language switcher */}
          <div className="group relative">
            <button className="inline-flex items-center gap-1.5 text-sm font-medium uppercase tracking-wide text-cream/85 transition-colors group-hover:text-white">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
              {locale}
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform duration-300 group-hover:rotate-180"><path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <div className="invisible absolute right-0 top-full z-50 pt-4 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="min-w-[160px] overflow-hidden rounded-2xl border border-white/10 bg-ink/95 p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md">
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={pathname}
                    locale={l as Locale}
                    className={`block rounded-xl px-4 py-2.5 text-sm transition-colors ${
                      l === locale ? "bg-brand-red/15 text-brand-redSoft" : "text-cream/80 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {localeNames[l as Locale]}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <a href={waLink("Hello Alta Vida — I'd like to plan a trip.")} target="_blank" rel="noopener noreferrer" className="btn-red text-xs">
            {t("planMyTrip")}
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span className={`h-0.5 w-6 bg-cream transition-all ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-cream transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-cream transition-all ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-ink/98 backdrop-blur-md transition-all duration-500 lg:hidden ${
          open ? "max-h-[760px]" : "max-h-0"
        }`}
      >
        <div className="container-x flex flex-col gap-1 py-5">
          {nav.map((item) => (
            <div key={item.href}>
              <Link href={item.href} className="block rounded-lg px-2 py-3 text-base font-medium text-cream/90 hover:bg-white/5 hover:text-white">
                {item.label}
              </Link>
              {item.children && (
                <div className="ml-3 flex flex-col border-l border-white/10 pl-3">
                  {item.children
                    .filter((c) => c.href !== item.href)
                    .map((child) => (
                      <Link key={child.href} href={child.href} className="rounded-lg px-2 py-2.5 text-sm text-cream/70 hover:bg-white/5 hover:text-white">
                        {child.label}
                      </Link>
                    ))}
                </div>
              )}
            </div>
          ))}

          {/* Language options */}
          <div className="mt-3 border-t border-white/10 pt-3">
            <span className="px-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/40">{t("language")}</span>
            <div className="mt-2 flex flex-wrap gap-2 px-2">
              {locales.map((l) => (
                <Link
                  key={l}
                  href={pathname}
                  locale={l as Locale}
                  className={`rounded-lg border px-3 py-1.5 text-sm ${
                    l === locale ? "border-brand-red bg-brand-red/10 text-brand-redSoft" : "border-white/15 text-cream/75"
                  }`}
                >
                  {localeNames[l as Locale]}
                </Link>
              ))}
            </div>
          </div>

          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-red mt-4">
            {t("planMyTrip")}
          </a>
        </div>
      </div>
    </header>
  );
}
