export const site = {
  name: "Alta Vida Tours",
  url: "https://altavidatours.com",
  tagline: "The High Life, Curated",
  poweredBy: "Powered by Treasure Egypt Tours & Travel",
  partnerName: "Treasure Egypt Tours & Travel",
  partnerUrl: "https://treasureegypttours.com",
  description:
    "Boutique journeys across Egypt, Jordan and Dubai — designed by regional experts, sailed, driven and guided with quiet luxury.",
  reservations: "+20 11 5753 3955",
  sales: "+20 100 153 8358",
  // Primary contact number (Reservations).
  phone: "+20 11 5753 3955",
  // WhatsApp line (Sales) — digits only for the wa.me URL.
  whatsapp: "201001538358",
  whatsappDisplay: "+20 100 153 8358",
  email: "info@altavidatours.com",
  // Web3Forms access key — powers the contact form (submissions are emailed).
  // Get a free key at https://web3forms.com (enter your inbox email).
  // Set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local / Vercel, or paste it below.
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "",
  address: "Pyramids View Tower 2, Mashaal Station, Haram, Giza, Egypt",
  instagram: "https://www.instagram.com/altavidatours",
  hours: "Daily, 10:00–19:00 (Cairo time)",
  // Booking deposit charged via the "Pay deposit" button on each tour.
  // Flat, per booking, to reserve — the balance is settled with a planner.
  // The figure is shown only on the secure /pay page, never on tour listings.
  depositAmount: 250,
  depositCurrency: "USD",
};

/** Build a /pay link pre-filled for a tour deposit. */
export function depositLink(tourTitle: string, slug: string) {
  const p = new URLSearchParams({
    amount: String(site.depositAmount),
    currency: site.depositCurrency,
    title: `Deposit — ${tourTitle}`,
    ref: `deposit-${slug}`,
  });
  return `/pay?${p.toString()}`;
}

export function waLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
