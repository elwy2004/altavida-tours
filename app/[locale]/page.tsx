import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { site, waLink } from "@/lib/site";

// Re-generate the page every hour so the Offer of the Month flips to the
// current month shortly after midnight on the 1st, without a redeploy.
export const revalidate = 3600;
import { getDestinationsL, getToursL } from "@/lib/i18n/content";
import TourCard from "@/components/TourCard";
import MonthlyOffer from "@/components/MonthlyOffer";
import TourFinder from "@/components/TourFinder";
import TrustStrip from "@/components/TrustStrip";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { faqSchema, breadcrumbSchema } from "@/lib/seo";

export default async function Home({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tc = await getTranslations("common");
  const tf = await getTranslations("faq");

  const destinations = getDestinationsL(locale);
  const featured = getToursL(locale).filter((tr) => tr.featured).slice(0, 6);
  const faqItems = tf.raw("items") as { q: string; a: string }[];

  return (
    <>
      <JsonLd data={[faqSchema(faqItems, locale), breadcrumbSchema([{ name: "Home", path: "/" }], locale)]} />
      {/* ---------- HERO ---------- */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <div className="absolute inset-0">
          <video
            src="/videos/classical-egypt-hero.mp4"
            poster="/images/egypt-pyramids-camels.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/30 to-transparent" />
        </div>

        <div className="container-x relative z-10 pt-28">
          <div className="max-w-3xl">
            <p className="kicker animate-fade-up">{t("kicker")}</p>
            <h1 className="mt-6 font-display text-5xl font-light leading-[1.04] text-cream animate-fade-up sm:text-6xl md:text-7xl">
              {t("heroTitle")}
              <span className="block italic text-brand-redSoft">{t("heroTitleAccent")}</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream/80 animate-fade-up">
              {t("heroSubtitle")}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4 animate-fade-up">
              <Link href="/tours" className="btn-red">{tc("exploreTourPackages")}</Link>
              <a href={waLink("Hello Alta Vida — I'd like to design a custom trip.")} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                {tc("designCustomTrip")}
              </a>
            </div>

            <div className="mt-9 max-w-2xl animate-fade-up">
              <TourFinder />
            </div>

            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-6 text-cream/75 animate-fade-up">
              {[
                ["20+", t("statYears")],
                ["3", t("statCountries")],
                ["100%", t("statPrivate")],
              ].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-3xl text-cream">{n}</div>
                  <div className="text-xs uppercase tracking-[0.18em] text-cream/55">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- TRUST STRIP ---------- */}
      <TrustStrip />

      {/* ---------- INTRO ---------- */}
      <section className="bg-cream text-ink">
        <div className="container-x grid gap-14 py-24 md:grid-cols-12 md:items-center">
          <div className="reveal md:col-span-6">
            <p className="kicker">{t("introKicker")}</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-ink md:text-5xl">{t("introTitle")}</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/70">{t("introBody1")}</p>
            <p className="mt-4 text-lg leading-relaxed text-ink/70">{t("introBody2")}</p>
          </div>

          <div className="reveal md:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                <Image src="/images/egypt-jordan-dubai.jpg" alt="Egypt, Jordan and Dubai in one scene" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- DESTINATIONS ---------- */}
      <section className="bg-ink py-24">
        <div className="container-x">
          <div className="reveal flex flex-col items-end justify-between gap-6 md:flex-row">
            <div>
              <p className="kicker">{t("destinationsKicker")}</p>
              <h2 className="mt-5 max-w-xl font-display text-4xl leading-tight text-cream md:text-5xl">{t("destinationsTitle")}</h2>
            </div>
            <p className="max-w-sm text-cream/60">{t("destinationsLead")}</p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {destinations.map((d) => (
              <Link key={d.slug} href={`/destinations/${d.slug}`} className="group reveal relative min-h-[420px] overflow-hidden rounded-3xl">
                <Image src={d.card} alt={d.name} fill sizes="(max-width:1024px) 100vw, 33vw" className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-redSoft">{d.kicker}</p>
                  <h3 className="mt-2 font-display text-3xl text-cream md:text-4xl">{d.name}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-cream/70">{d.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cream transition-transform group-hover:translate-x-1">
                    {t("discover")} {d.name}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEATURED TOURS ---------- */}
      <section className="bg-cream py-24 text-ink">
        <div className="container-x">
          <div className="reveal flex flex-col items-end justify-between gap-6 md:flex-row">
            <div>
              <p className="kicker">{t("featuredKicker")}</p>
              <h2 className="mt-5 font-display text-4xl leading-tight text-ink md:text-5xl">{t("featuredTitle")}</h2>
            </div>
            <Link href="/tours" className="btn-dark shrink-0">{tc("viewAllTourPackages")}</Link>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((tr) => (
              <div key={tr.slug} className="reveal">
                <TourCard tour={tr} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- MONTHLY OFFER ---------- */}
      <MonthlyOffer />

      {/* ---------- WHY ALTA VIDA ---------- */}
      <section className="relative overflow-hidden py-28">
        <Image src="/images/jordan-wadirum.jpg" alt="Wadi Rum desert, Jordan" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="container-x relative z-10">
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="kicker kicker-center justify-center">{t("whyKicker")}</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-cream md:text-5xl">{t("whyTitle")}</h2>
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {[
              ["01", "Designed around you", "Every itinerary starts blank. Tell us your pace, your taste and your dates — we build the rest."],
              ["02", "The doors others can't open", "Private site access, dahabiya sailings and desert camps, through relationships built over two decades."],
              ["03", "Cared for, end to end", "One planner, 24/7 on-trip support, and local teams who treat you as their guest."],
            ].map(([n, ti, d]) => (
              <div key={n} className="reveal">
                <div className="font-display text-5xl text-brand-red/90">{n}</div>
                <h3 className="mt-4 font-display text-2xl text-cream">{ti}</h3>
                <p className="mt-3 leading-relaxed text-cream/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <FAQ />

      {/* ---------- CTA ---------- */}
      <section className="bg-cream py-24 text-ink">
        <div className="container-x">
          <div className="reveal relative overflow-hidden rounded-3xl bg-ink px-8 py-16 text-center md:px-16 md:py-20">
            <div className="absolute inset-0 opacity-30">
              <Image src="/images/dubai-beach.jpg" alt="" fill sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-ink/70" />
            </div>
            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="kicker kicker-center justify-center">{t("ctaKicker")}</p>
              <h2 className="mt-5 font-display text-4xl leading-tight text-cream md:text-5xl">{t("ctaTitle")}</h2>
              <p className="mt-5 text-lg text-cream/75">{t("ctaText")}</p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link href="/contact" className="btn-red">{tc("requestProposal")}</Link>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost">{site.phone}</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
