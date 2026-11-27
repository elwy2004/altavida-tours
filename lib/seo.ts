import { site } from "./site";
import { destinations, tours, type Tour } from "./data";
import { absLocalePath } from "@/lib/i18n/hreflang";

const abs = (path: string) => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * TravelAgency / Organization node — emitted site-wide in the root layout.
 * No aggregateRating: add one only once a verified, linkable review source
 * exists. Includes explicit knowsAbout entries mirroring the queries we're
 * targeting (Egypt tours, Nile cruises, Petra, Dubai, etc.).
 */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${site.url}/#organization`,
    name: site.name,
    alternateName: ["Alta Vida", "Alta Vida Travel"],
    slogan: site.tagline,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: abs("/images/logo.jpg"),
      width: 512,
      height: 512,
    },
    image: [
      abs("/images/egypt-pyramids-camels.jpg"),
      abs("/images/jordan-petra.jpg"),
      abs("/images/dubai-skyline.jpg"),
    ],
    description: site.description,
    email: site.email,
    telephone: site.reservations,
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Pyramids View Tower 2, Mashaal Station, Haram",
      addressLocality: "Giza",
      addressRegion: "Giza Governorate",
      postalCode: "12556",
      addressCountry: "EG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 29.9773,
      longitude: 31.1325,
    },
    hasMap: "https://www.google.com/maps/search/?api=1&query=29.9773,31.1325",
    openingHours: "Mo-Su 10:00-19:00",
    areaServed: [
      { "@type": "Country", name: "Egypt" },
      { "@type": "Country", name: "Jordan" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    knowsAbout: [
      "Egypt tours",
      "Luxury Egypt travel",
      "Private Egypt tour packages",
      "Nile cruises",
      "Nile dahabiya cruises",
      "Pyramids of Giza tours",
      "Luxor and Aswan tours",
      "Abu Simbel excursions",
      "Jordan tours",
      "Petra tours",
      "Wadi Rum desert safari",
      "Dead Sea tours",
      "Dubai tours",
      "Dubai and Abu Dhabi tours",
      "Desert safari Dubai",
      "Tailor-made Middle East holidays",
    ],
    makesOffer: [
      { "@type": "Offer", name: "Private Egypt tour packages", areaServed: "EG" },
      { "@type": "Offer", name: "Private Jordan tour packages", areaServed: "JO" },
      { "@type": "Offer", name: "Private Dubai tour packages", areaServed: "AE" },
      { "@type": "Offer", name: "Multi-country Egypt · Jordan · Dubai itineraries" },
    ],
    knowsLanguage: ["en", "es", "pt", "it", "fr", "ar"],
    sameAs: [site.instagram, site.partnerUrl],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.reservations,
        contactType: "reservations",
        availableLanguage: ["en", "es", "pt", "it", "fr", "ar"],
        areaServed: ["EG", "JO", "AE"],
      },
      {
        "@type": "ContactPoint",
        telephone: site.sales,
        contactType: "sales",
        availableLanguage: ["en", "es", "pt", "it", "fr", "ar"],
        areaServed: ["EG", "JO", "AE"],
      },
    ],
    parentOrganization: {
      "@type": "Organization",
      name: site.partnerName,
      url: site.partnerUrl,
    },
  };
}

/** WebSite node with a sitewide search action + per-locale inLanguage. */
export function websiteSchema(locale: string = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.description,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: locale,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/tours?country={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/** BreadcrumbList for any page — locale-aware. */
export function breadcrumbSchema(
  items: { name: string; path: string }[],
  locale: string = "en"
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absLocalePath(locale, it.path),
    })),
  };
}

/** A single tour package as a TouristTrip (rich SERP + Google Trips). */
export function tourSchema(tour: Tour, locale: string = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "@id": `${absLocalePath(locale, `/tours/${tour.slug}`)}#trip`,
    name: tour.title,
    description: tour.summary,
    image: abs(tour.image),
    url: absLocalePath(locale, `/tours/${tour.slug}`),
    touristType: ["Cultural travellers", "Historical travellers", "Luxury travellers"],
    provider: { "@id": `${site.url}/#organization` },
    inLanguage: locale,
    offers: {
      "@type": "Offer",
      price: String(tour.pricing?.doubleUSD ?? tour.priceFrom),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: absLocalePath(locale, `/tours/${tour.slug}`),
      seller: { "@id": `${site.url}/#organization` },
      priceSpecification: {
        "@type": "PriceSpecification",
        price: String(tour.pricing?.doubleUSD ?? tour.priceFrom),
        priceCurrency: "USD",
        description: tour.pricing
          ? `From $${tour.pricing.doubleUSD} per person in a double room — ${tour.pricing.category}`
          : `From $${tour.priceFrom} per person, private tour`,
      },
    },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: tour.itinerary.length,
      itemListElement: tour.itinerary.map((step, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${step.day}: ${step.title}`,
        description: step.text,
      })),
    },
    duration: `P${tour.days}D`,
    subjectOf: {
      "@type": "CreativeWork",
      about: `${tour.days}-day / ${tour.nights}-night private tour in ${tour.country}`,
    },
  };
}

/** A destination as a TouristDestination containing its tours. */
export function destinationSchema(slug: string, locale: string = "en") {
  const d = destinations.find((x) => x.slug === slug);
  if (!d) return null;
  const dTours = tours.filter((t) => t.country === d.name);
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: d.name,
    description: d.blurb,
    image: abs(d.hero),
    url: absLocalePath(locale, `/destinations/${d.slug}`),
    touristType: ["Luxury travellers", "Private travellers"],
    includesAttraction: d.highlights.map((h) => ({
      "@type": "TouristAttraction",
      name: h.title,
      description: h.text,
    })),
    ...(dTours.length
      ? {
          hasPart: dTours.map((t) => ({
            "@type": "TouristTrip",
            name: t.title,
            url: absLocalePath(locale, `/tours/${t.slug}`),
          })),
        }
      : {}),
  };
}

/** ItemList of all tours for the listing page. */
export function tourListSchema(locale: string = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Alta Vida Tours — Tour Packages",
    numberOfItems: tours.length,
    itemListElement: tours.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.title,
      url: absLocalePath(locale, `/tours/${t.slug}`),
    })),
  };
}

/**
 * FAQPage — visible-text Q&A rendered on the home page.
 * Google requires the answers to appear on the page for FAQ rich results;
 * the same catalog keys drive the visible FAQ section.
 */
export function faqSchema(items: { q: string; a: string }[], locale: string = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absLocalePath(locale, "/")}#faq`,
    inLanguage: locale,
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}
