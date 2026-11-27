import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { site, waLink } from "@/lib/site";
import CookieSettingsButton from "./CookieSettingsButton";

export default function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const tc = useTranslations("common");
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Link href="/" className="flex items-center gap-3">
            <span className="relative h-12 w-12 overflow-hidden rounded-full ring-1 ring-white/20">
              <Image src="/images/logo.jpg" alt="Alta Vida Tours" fill sizes="48px" className="object-cover" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-xl tracking-wide text-cream">ALTA VIDA</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.34em] text-brand-redSoft">Tours</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">{t("tagline")}</p>
          <p className="mt-4 text-xs uppercase tracking-[0.24em] text-cream/40">{site.poweredBy}</p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-redSoft">{t("destinations")}</h4>
          <ul className="mt-5 space-y-3 text-sm text-cream/70">
            <li><Link href="/destinations/egypt" className="link-underline hover:text-white">Egypt</Link></li>
            <li><Link href="/destinations/jordan" className="link-underline hover:text-white">Jordan</Link></li>
            <li><Link href="/destinations/dubai" className="link-underline hover:text-white">Dubai</Link></li>
            <li><Link href="/tours" className="link-underline hover:text-white">{tn("tourPackages")}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-redSoft">{t("company")}</h4>
          <ul className="mt-5 space-y-3 text-sm text-cream/70">
            <li><Link href="/about" className="link-underline hover:text-white">{t("aboutLink")}</Link></li>
            <li><Link href="/contact" className="link-underline hover:text-white">{tn("contact")}</Link></li>
            <li><Link href="/pay" className="link-underline hover:text-white">{t("payBooking")}</Link></li>
            <li><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-white">{t("instagram")}</a></li>
            <li><a href={site.partnerUrl} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-white">Treasure Egypt Tours &amp; Travel</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-redSoft">{t("getInTouch")}</h4>
          <ul className="mt-5 space-y-3 text-sm text-cream/70">
            <li><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
            <li className="leading-relaxed text-cream/55">{site.address}</li>
          </ul>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-red mt-5 text-xs">
            {tc("chatWhatsapp")}
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/45 md:flex-row">
          <p>© {new Date().getFullYear()} Alta Vida Tours. {t("rights")}</p>
          <p className="flex gap-5">
            <Link href="/privacy" className="link-underline hover:text-white">{t("privacy")}</Link>
            <Link href="/booking-terms" className="link-underline hover:text-white">{t("terms")}</Link>
            <CookieSettingsButton />
          </p>
          <p>{site.poweredBy} · Giza, Egypt</p>
        </div>
      </div>
    </footer>
  );
}
