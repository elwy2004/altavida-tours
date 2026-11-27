import { site } from "./site";

/**
 * Privacy policy and booking terms (English only; other locales show a note).
 * Written from what the site actually does: enquiry forms → Treasure Egypt's
 * reservation system, WhatsApp, PayLink checkout, Meta Pixel + lead forms, Vercel.
 * Anything commercial (cancellation charges, balance date, refund conditions)
 * points to the written proposal rather than stating figures we haven't confirmed.
 */
export type LegalSection = { heading: string; body: string[] };
export type LegalDoc = { updated: string; intro: string; sections: LegalSection[] };

const UPDATED = "2 November 2026";

export const privacyPolicy: LegalDoc = {
  updated: UPDATED,
  intro: `This policy explains what personal information ${site.name} collects, why, who we share it with and the choices you have. ${site.name} is a private-travel brand powered by ${site.partnerName}, ${site.address}.`,
  sections: [
    {
      heading: "Who to contact",
      body: [
        `For any privacy question or request, email ${site.email} or write to us at ${site.address}. We reply within one month.`,
      ],
    },
    {
      heading: "What we collect",
      body: [
        "Details you give us: your name, email address, phone or WhatsApp number, number of travellers, approximate dates, destination, travel style and anything you write in your message. This applies whether you use a form on this website, a Facebook or Instagram lead form, WhatsApp, email or phone.",
        "Booking details: once you book, the information needed to arrange your trip, such as passport names, dates of birth, flight details, dietary or mobility needs you choose to share.",
        "Payments: card payments are taken on PayLink's secure checkout. We do not see or store your card number.",
        "Website data: with your permission (see Cookies below), the Meta Pixel sets cookies and records pages viewed and enquiries sent. We also store campaign tags (such as utm_source) in your browser session so we know which advert or link brought you to an enquiry.",
      ],
    },
    {
      heading: "Why we use it",
      body: [
        "To reply to your enquiry and prepare a tailored proposal (steps you have asked us to take before a contract).",
        "To arrange and operate your booking with hotels, boats, guides and transport, and to take payment (performance of our contract with you).",
        "To follow up on an enquiry you have made (our legitimate interests). You can ask us to stop at any time.",
        "To measure which of our adverts work, using the Meta Pixel, with your consent where the law requires it.",
        "To meet accounting, tax and legal obligations.",
      ],
    },
    {
      heading: "Who we share it with",
      body: [
        `${site.partnerName}, which operates our bookings and hosts our reservation system.`,
        "The suppliers needed for your trip, such as hotels, Nile cruise and dahabiya operators, guides, drivers and airlines, only as far as each needs it.",
        "Service providers acting for us: PayLink (payments), Meta Platforms (the Meta Pixel, Facebook and Instagram lead forms, WhatsApp) and Vercel (website hosting).",
        "We do not sell your personal information.",
      ],
    },
    {
      heading: "International transfers",
      body: [
        "We are based in Egypt, and some of our providers process data in other countries, including the United States. Where we transfer data from the UK or the European Economic Area, we rely on the safeguards those providers offer, such as standard contractual clauses.",
      ],
    },
    {
      heading: "How long we keep it",
      body: [
        "We keep enquiry details for as long as we need them to answer and follow up on your enquiry, and booking records for as long as accounting and legal obligations require. After that we delete or anonymise them.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        "Depending on where you live, you can ask to access, correct or delete your information, object to or restrict how we use it, ask for a copy in a portable format, and withdraw any consent you have given. Email us to make a request.",
        "If you are in the UK you can complain to the Information Commissioner's Office (ico.org.uk); in the EU, to your local data-protection authority. We would appreciate the chance to resolve your concern first.",
      ],
    },
    {
      heading: "Cookies",
      body: [
        "The Meta Pixel sets cookies to measure our advertising. If you visit from the UK, the EU, the EEA or Switzerland, it only loads after you choose \"Accept\" in our cookie banner; elsewhere it loads by default. You can change your choice at any time with \"Cookie settings\" at the bottom of every page.",
        "The site works the same whether you accept or decline. You can also block or delete cookies in your browser settings and manage how Meta uses your data in your Facebook or Instagram ad preferences.",
      ],
    },
    {
      heading: "Changes",
      body: ["We may update this policy. The date at the top shows the latest version."],
    },
  ],
};

export const bookingTerms: LegalDoc = {
  updated: UPDATED,
  intro: `These terms apply to trips booked with ${site.name}, powered by ${site.partnerName}. Your written proposal and booking confirmation set out the specific details of your trip and form part of these terms. If they differ, the proposal and confirmation apply.`,
  sections: [
    {
      heading: "Proposals and prices",
      body: [
        "Proposals are free and carry no obligation. Prices shown on this website are \"from\" prices per person, sharing a double room. The final price depends on hotel category, season, party size and availability, and is the price in your written proposal.",
        "International flights are not included unless your proposal says so.",
      ],
    },
    {
      heading: "Booking and payment",
      body: [
        `Your booking is confirmed when we receive your deposit (from ${site.depositCurrency} ${site.depositAmount}), paid securely through PayLink, and send you a booking confirmation.`,
        "The balance is due before travel, on the date stated in your proposal.",
      ],
    },
    {
      heading: "What is included",
      body: [
        "Your proposal lists exactly what is and is not included: accommodation, transfers, guiding, sightseeing, meals and any internal flights. Anything not listed is not included.",
      ],
    },
    {
      heading: "Changes and cancellations by you",
      body: [
        "Please tell us in writing (email or WhatsApp) if you want to change or cancel your trip. Any charges, and the conditions for refunding your deposit, are set out in your proposal and booking confirmation. They reflect the terms our hotels, boats and airlines apply to us.",
      ],
    },
    {
      heading: "Changes and cancellations by us",
      body: [
        "If we have to make a significant change before you travel, we will tell you as soon as possible and offer an alternative or a refund of the money you have paid us for the affected services. If we cancel your trip, you will receive a full refund of the money you have paid us.",
      ],
    },
    {
      heading: "Shared services and itineraries",
      body: [
        "Nile cruises and dahabiya sailings are shared with other guests unless your proposal states a private charter. The vessel is assigned according to your departure date.",
        "Sailing schedules and moorings can change with wind, water level and site opening hours. Your guide or captain may adjust the order of visits on the day.",
      ],
    },
    {
      heading: "Passports, visas and health",
      body: [
        "You are responsible for holding a valid passport, the visas you need and any health requirements for each country you visit. We are happy to advise as part of your itinerary.",
      ],
    },
    {
      heading: "Travel insurance",
      body: ["We strongly recommend comprehensive travel insurance covering cancellation, medical costs and repatriation."],
    },
    {
      heading: "Contact",
      body: [`${site.email} · Reservations ${site.reservations} · ${site.address}`],
    },
  ],
};
