/**
 * Featured promotion shown in the "Offer of the Month" section.
 * Twelve monthly variants — the component auto-selects the one that matches
 * the current month via `getMonthlyOffer()`, so the site stays fresh with
 * zero editing. Each offer is themed to the season (desert cool months,
 * holiday weeks, shoulder-season early-bird, high-season perks, etc).
 */
export type MonthlyOffer = {
  month: string;
  title: string;
  headline: string;
  text: string;
  code: string;
  image: string;
  perks: string[];
  /** Headline discount for the medallion; omit when the offer is not a % off. */
  discount?: string;
};

const MONTHLY_OFFERS: MonthlyOffer[] = [
  // 0 — January
  {
    month: "January",
    title: "The New Year Journey",
    headline: "Start the year with 15% off any private tour — plus a Nile dinner cruise on us.",
    text: "Open the year in Egypt, Jordan or Dubai. Book before 31 January and we'll take 15% off any package, with a complimentary Nile dinner cruise for two on Egypt itineraries.",
    code: "ALTAVIDA-JAN",
    discount: "15%",
    image: "/images/egypt-pyramids-camels.jpg",
    perks: [
      "15% off any private tour",
      "Complimentary Nile dinner cruise for two (Egypt)",
      "Free date changes up to 30 days before travel",
    ],
  },
  // 1 — February
  {
    month: "February",
    title: "The February Two-for-One",
    headline: "Travel in a pair — the second traveller flies internally on us.",
    text: "A private Egypt trip for two before the end of February earns a complimentary second internal flight (Cairo-Luxor or Cairo-Aswan), plus a candlelit Nile dinner.",
    code: "ALTAVIDA-FEB",
    image: "/images/aswan-felucca.jpg",
    perks: [
      "Second internal flight on us (Egypt)",
      "Private candlelit Nile dinner for two",
      "10% off any add-on day excursion",
    ],
  },
  // 2 — March
  {
    month: "March",
    title: "The Spring Opening",
    headline: "15% off and a sunrise hot-air balloon over Luxor.",
    text: "Egypt in March is magic — balloons at dawn and perfect sailing weather. Book before 31 March for 15% off plus a sunrise hot-air balloon ride over Luxor's West Bank.",
    code: "ALTAVIDA-MAR",
    discount: "15%",
    image: "/images/luxor-karnak.jpg",
    perks: [
      "15% off any private tour",
      "Sunrise hot-air balloon over Luxor on us",
      "Private Egyptologist on every ancient site",
    ],
  },
  // 3 — April
  {
    month: "April",
    title: "The Petra Early-Bird",
    headline: "Jordan 7-nighters — 20% off and Petra by Night included.",
    text: "A full week in Jordan before 30 April unlocks 20% off and the famous Petra by Night candlelit visit as our gift.",
    code: "ALTAVIDA-APR",
    discount: "20%",
    image: "/images/jordan-petra.jpg",
    perks: [
      "20% off any 7-night Jordan tour",
      "Petra by Night candlelit entry included",
      "Upgrade to a 5-star Dead Sea resort for free",
    ],
  },
  // 4 — May
  {
    month: "May",
    title: "The Shoulder-Season Save",
    headline: "The best weather, the quiet months — 20% off any private tour.",
    text: "May is Egypt and Jordan at their most peaceful. Book any Alta Vida package before 31 May for 20% off and a complimentary private 4x4 Wadi Rum sunset drive on Jordan trips.",
    code: "ALTAVIDA-MAY",
    discount: "20%",
    image: "/images/jordan-wadirum.jpg",
    perks: [
      "20% off any private tour",
      "Private 4x4 Wadi Rum sunset drive (Jordan)",
      "Complimentary Nile felucca ride (Egypt)",
    ],
  },
  // 5 — June
  {
    month: "June",
    title: "The Red Sea Getaway",
    headline: "Add 3 nights on the Red Sea — on us — to any Egypt tour.",
    text: "Book an Egypt classic in June and we'll bolt on 3 complimentary nights at a half-board Hurghada or El Gouna resort. Finish the pyramids by day, finish on the beach.",
    code: "ALTAVIDA-JUN",
    image: "/images/red-sea.jpg",
    perks: [
      "3 free nights on the Red Sea with any Egypt tour",
      "Private airport-to-resort transfers",
      "10% off any dahabiya Nile sailing",
    ],
  },
  // 6 — July
  {
    month: "July",
    title: "The Dubai Summer Edit",
    headline: "A free day in Abu Dhabi with any Dubai tour.",
    text: "Dubai nights, early mornings, cool poolside afternoons. Book a July Dubai package and we'll add a chauffeured private day to Abu Dhabi — the Grand Mosque, Emirates Palace lunch, Louvre Abu Dhabi — at no cost.",
    code: "ALTAVIDA-JUL",
    image: "/images/dubai-skyline.jpg",
    perks: [
      "Free full-day private Abu Dhabi tour",
      "Complimentary 5-star hotel room upgrade",
      "Private yacht sunset add-on at 50% off",
    ],
  },
  // 7 — August
  {
    month: "August",
    title: "The August Family Escape",
    headline: "Kids under 12 travel free on any Egypt or Jordan tour.",
    text: "Make it a family trip. Up to two children under 12 join free (land arrangements) when travelling with two paying adults on any August Alta Vida itinerary.",
    code: "ALTAVIDA-AUG",
    image: "/images/egypt-cairo.jpg",
    perks: [
      "Up to 2 kids under 12 free (land only)",
      "Family-friendly guides on every site",
      "Camel ride at the Pyramids on us",
    ],
  },
  // 8 — September
  {
    month: "September",
    title: "The September Escape",
    headline: "Save 15% on any private tour — plus a Nile dinner cruise on us.",
    text: "Book any Alta Vida tour across Egypt, Jordan or Dubai before 30 September for 15% off, with a complimentary Nile dinner cruise for two on Egypt itineraries.",
    code: "ALTAVIDA-SEP",
    discount: "15%",
    image: "/images/egypt-pyramids-camels.jpg",
    perks: [
      "15% off any private tour",
      "Complimentary Nile dinner cruise for two (Egypt)",
      "Free date changes up to 30 days before travel",
    ],
  },
  // 9 — October
  {
    month: "October",
    title: "The October Nile Escape",
    headline: "The dahabiya season begins — 15% off every Nile sailing.",
    text: "October reopens the dahabiya calendar. Book any Alta Vida Nile sail — classic cruise or private dahabiya — before 31 October for 15% off plus a complimentary private tour of Luxor's West Bank.",
    code: "ALTAVIDA-OCT",
    discount: "15%",
    image: "/images/aswan-philae.jpg",
    perks: [
      "15% off any Nile cruise or dahabiya",
      "Private West Bank tour on us",
      "Free room upgrade in Cairo (subject to availability)",
    ],
  },
  // 10 — November
  {
    month: "November",
    title: "The November Peak-Season Deal",
    headline: "The best month to visit — book early and save 10% + a day in Alexandria.",
    text: "November is Egypt at its best weather. Lock in before 30 November for 10% off and a complimentary chauffeured day to Alexandria (library, catacombs, seafront lunch).",
    code: "ALTAVIDA-NOV",
    discount: "10%",
    image: "/images/egypt-sphinx.jpg",
    perks: [
      "10% off any private tour",
      "Free full-day private Alexandria excursion",
      "Priority 48-hour proposal turnaround",
    ],
  },
  // 11 — December
  {
    month: "December",
    title: "The Festive Season Journey",
    headline: "Travel over the holidays — complimentary room upgrades, no single supplement.",
    text: "A private Egypt, Jordan or Dubai trip over the festive season gets automatic room upgrades at every hotel (subject to availability) and the single supplement waived for solo travellers.",
    code: "ALTAVIDA-DEC",
    image: "/images/dubai-burj-al-arab.jpg",
    perks: [
      "Automatic room upgrades at every hotel",
      "Single supplement waived",
      "Complimentary festive-season gift on arrival",
    ],
  },
];

/** Current-month offer. Resolves every render against new Date(), so the
 *  featured promotion rotates automatically at midnight on the 1st. */
export function getMonthlyOffer(now: Date = new Date()): MonthlyOffer {
  return MONTHLY_OFFERS[now.getMonth()];
}

/** Legacy alias — keeps older imports working but is now live-rotating. */
export const monthlyOffer: MonthlyOffer = getMonthlyOffer();

export type Destination = {
  slug: "egypt" | "jordan" | "dubai";
  name: string;
  country: string;
  kicker: string;
  hero: string;
  card: string;
  gallery: string[];
  blurb: string;
  intro: string;
  highlights: { title: string; text: string }[];
  experiences: string[];
  bestTime: string;
  idealTrip: string;
};

export const destinations: Destination[] = [
  {
    slug: "egypt",
    name: "Egypt",
    country: "Egypt",
    kicker: "Land of the Pharaohs",
    hero: "/images/egypt-pyramids-camels.jpg",
    card: "/images/egypt-sphinx.jpg",
    gallery: [
      "/images/egypt-pyramids-camels.jpg",
      "/images/egypt-sphinx.jpg",
      "/images/egypt-pyramid.jpg",
      "/images/egypt-cairo.jpg",
      "/images/egypt-sphinx-2.jpg",
    ],
    blurb:
      "Seven thousand years of civilisation, from the Giza Plateau to a private dahabiya drifting down the Nile.",
    intro:
      "Egypt is where Alta Vida began. We know the guardians of the tombs, the captains of the river and the chefs of the old city — and we open those doors for you. Stand before the Pyramids at dawn before the crowds arrive, sail the Nile the slow way, and walk temples lit only by torchlight.",
    highlights: [
      { title: "The Giza Plateau", text: "Private early access to the Pyramids and the Great Sphinx with an Egyptologist." },
      { title: "Nile by Dahabiya", text: "A hand-built sailboat for a dozen guests — Aswan to Luxor, the way the pharaohs travelled." },
      { title: "Luxor & the Valley of Kings", text: "Karnak, Hatshepsut and royal tombs with a private guide and skip-the-line access." },
      { title: "Old Cairo", text: "Islamic Cairo, the Khan el-Khalili bazaar and the Grand Egyptian Museum." },
    ],
    experiences: [
      "Sunrise hot-air balloon over Luxor's West Bank",
      "Private Egyptologist for every ancient site",
      "Dahabiya sailing on the Nile",
      "Dinner in a restored Cairo mansion",
    ],
    bestTime: "October – April",
    idealTrip: "7–10 nights",
  },
  {
    slug: "jordan",
    name: "Jordan",
    country: "Jordan",
    kicker: "The Rose-Red City",
    hero: "/images/jordan-petra.jpg",
    card: "/images/jordan-petra.jpg",
    gallery: [
      "/images/jordan-petra.jpg",
      "/images/jordan-monastery.jpg",
      "/images/jordan-wadirum.jpg",
    ],
    blurb:
      "Walk the Siq into Petra, sleep under the stars of Wadi Rum and float on the Dead Sea.",
    intro:
      "Jordan is compact, safe and staggeringly beautiful — a country you can cross in a week yet remember for a lifetime. Alta Vida pairs the icons with the quiet corners: a Bedouin camp deep in Wadi Rum, a chef's table in Amman, and Petra after dark by candlelight.",
    highlights: [
      { title: "Petra", text: "Enter through the Siq to the Treasury, then climb to the Monastery above the valley." },
      { title: "Wadi Rum", text: "A luxury desert camp among the sandstone giants — 4x4 by day, stars by night." },
      { title: "The Dead Sea", text: "Float on the lowest point on earth and unwind at a private shore resort." },
      { title: "Amman & Jerash", text: "The white city and one of the best-preserved Roman provincial cities in the world." },
    ],
    experiences: [
      "Petra by Night under a thousand candles",
      "Overnight in a Wadi Rum bubble camp",
      "4x4 through the desert with Bedouin guides",
      "Floating and mud spa on the Dead Sea",
    ],
    bestTime: "March – May & September – November",
    idealTrip: "4–6 nights",
  },
  {
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    kicker: "The Future, in Gold",
    hero: "/images/dubai-skyline.jpg",
    card: "/images/dubai-burj-al-arab.jpg",
    gallery: [
      "/images/dubai-skyline.jpg",
      "/images/dubai-burj-al-arab.jpg",
      "/images/dubai-beach.jpg",
      "/images/uae-mosque.jpg",
    ],
    blurb:
      "The world's boldest city — the Burj Khalifa, golden desert dunes and the Arabian Gulf.",
    intro:
      "Dubai is the modern counterpoint to the ancient world — a city that builds the impossible and does it in style. Alta Vida gives you the skip-the-line towers and the private-yacht sunsets, but also the old creek, the spice souks and a desert that turns gold at dusk.",
    highlights: [
      { title: "Burj Khalifa", text: "Priority access to the world's tallest building and its highest observation deck." },
      { title: "Desert Safari", text: "Dune driving, camels and a private dinner beneath the stars in the Arabian desert." },
      { title: "Gulf by Yacht", text: "A private charter past the Palm, the Marina and the Burj Al Arab at golden hour." },
      { title: "Old & New Dubai", text: "Al Fahidi's wind-towers and gold souk, then the world's finest dining and design." },
    ],
    experiences: [
      "Private yacht sunset on the Arabian Gulf",
      "Premium desert safari with fine dining",
      "Burj Khalifa 'At the Top Sky' access",
      "Abu Dhabi & the Grand Mosque day trip",
    ],
    bestTime: "November – March",
    idealTrip: "3–5 nights",
  },
];

export function getDestination(slug: string) {
  return destinations.find((d) => d.slug === slug);
}

/* ------------------------------------------------------------------ */
/*  Tour packages — sourced from Treasure Egypt Tours & Travel        */
/* ------------------------------------------------------------------ */

export type Tour = {
  slug: string;
  title: string;
  country: "Egypt" | "Jordan" | "Dubai";
  days: number;
  nights: number;
  priceFrom: number;
  image: string;
  tag: string;
  featured?: boolean;
  summary: string;
  itinerary: { day: string; title: string; text: string }[];
  includes: string[];
  /**
   * Real published pricing when set. `priceFrom` is a legacy placeholder used
   * for cards without a confirmed rate; `pricing` supersedes it visually and
   * in JSON-LD `offers` when present.
   */
  pricing?: {
    doubleUSD: number;   // per person in a double room, USD
    category: string;    // e.g. "Bronze (3 / 4 stars)", "Bronze + Dahabiya"
  };
  /** Optional mp4 served from /public, plays muted + looped in the hero. */
  heroVideo?: string;
};

const PRICE = 849;

export const tours: Tour[] = [
  /* ----------------------------- EGYPT ----------------------------- */
  {
    slug: "10-days-09-nights-classical-egypt",
    title: "10 Days Classical Egypt",
    country: "Egypt",
    days: 10, nights: 9, priceFrom: 1710, image: "/images/egypt-pyramids-camels.jpg",
    heroVideo: "/videos/classical-egypt-hero.mp4",
    pricing: { doubleUSD: 1710, category: "Bronze + Dahabiya" },
    tag: "Best Seller", featured: true,
    summary: "The classic Egypt in full — Cairo's pyramids and museums, then a 3-night dahabiya sail past Philae, Kom Ombo and Edfu to Luxor.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Cairo", text: "Airport assistance and transfer to your hotel." },
      { day: "Day 2", title: "Giza Pyramids & Sphinx", text: "The pyramids of Cheops, Chephren and Mycerinus and the Sphinx, then fly to Aswan." },
      { day: "Day 3", title: "Philae & the Nile begins", text: "Philae Temple, board the dahabiya and visit Kom Ombo and Gebel el-Silsila." },
      { day: "Day 4", title: "Edfu", text: "Sail to Edfu to see the great Temple of Horus, continuing toward Luxor." },
      { day: "Day 5", title: "El Kab & Esna", text: "El Kab's temples and cliff tombs, then sail on to Esna." },
      { day: "Day 6", title: "Luxor temples", text: "Disembark and tour Karnak and Luxor temples; overnight in Luxor." },
      { day: "Day 7", title: "Valley of the Kings", text: "The royal tombs, Hatshepsut Temple and the Colossi of Memnon, then fly to Cairo." },
      { day: "Day 8", title: "Free day in Cairo", text: "Optional Citadel, Mohamed Ali Mosque and Khan el-Khalili bazaar." },
      { day: "Day 9", title: "Alexandria (optional)", text: "Optional day trip to the catacombs, Qaitbey fortress and the Library." },
      { day: "Day 10", title: "Departure", text: "Breakfast and transfer to Cairo airport." },
    ],
    includes: [
      "Airport meet & assist and all transfers",
      "4 nights Cairo, 1 Aswan, 1 Luxor, 3 nights dahabiya (full board)",
      "Private Egyptologist and guided sightseeing",
      "Giza, Philae, Kom Ombo, Edfu, Karnak & Valley of the Kings",
    ],
  },
  {
    slug: "08-days-07-nights-egypt-classic",
    title: "8 Days Egypt Classic",
    country: "Egypt",
    days: 8, nights: 7, priceFrom: PRICE, image: "/images/egypt-sphinx.jpg",
    tag: "Best Seller", featured: true,
    summary: "Cairo, Giza and the Grand Egyptian Museum, then a 3-night Nile cruise from Aswan to Luxor through the great temples.",
    itinerary: [
      { day: "Day 1", title: "Arrival – Cairo", text: "Airport assistance and hotel transfer." },
      { day: "Day 2", title: "Pyramids & Grand Egyptian Museum", text: "The Giza plateau, the Sphinx and the new Grand Egyptian Museum." },
      { day: "Day 3", title: "Cairo – Aswan", text: "Fly to Aswan, visit Philae Temple and board your Nile cruise." },
      { day: "Day 4", title: "Kom Ombo & Edfu", text: "The crocodile-god temple of Sobek, then on to Edfu." },
      { day: "Day 5", title: "Luxor", text: "Karnak and Luxor temples with their colossal statues." },
      { day: "Day 6", title: "Luxor – Cairo", text: "Fly back to Cairo for your hotel and overnight." },
      { day: "Day 7", title: "Alexandria (optional)", text: "Optional day trip to the catacombs, Qaitbey fortress and the Library." },
      { day: "Day 8", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and all transfers",
      "4 nights Cairo + 3 nights Nile cruise (full board)",
      "Giza Pyramids, Sphinx & Grand Egyptian Museum",
      "Philae, Kom Ombo, Karnak & Luxor temples",
    ],
  },
  {
    slug: "04-days-nile-cruise-aswan-luxor",
    title: "4 Days Nile Cruise Aswan–Luxor",
    country: "Egypt",
    days: 4, nights: 3, priceFrom: PRICE, image: "/images/egypt-pyramid.jpg",
    tag: "Nile Cruise", featured: true,
    summary: "A focused 3-night Nile cruise from Aswan to Luxor — Philae, Kom Ombo, Edfu, Karnak and the Valley of the Kings.",
    itinerary: [
      { day: "Day 1", title: "Aswan", text: "Arrival, Philae Temple and a Nubian village, then board the cruise." },
      { day: "Day 2", title: "Kom Ombo", text: "The temple of the crocodile-god Sobek; optional Abu Simbel excursion." },
      { day: "Day 3", title: "Edfu & Luxor", text: "The Temple of Horus by carriage, then sail to Luxor for Karnak and Luxor temples." },
      { day: "Day 4", title: "Valley of the Kings", text: "The royal tombs, Hatshepsut Temple and the Colossi of Memnon; fly to Cairo." },
    ],
    includes: [
      "Aswan airport meet & assist",
      "3 nights Nile cruise (full board)",
      "Philae, Kom Ombo, Edfu, Karnak temples",
      "Valley of the Kings & Hatshepsut Temple",
    ],
  },
  {
    slug: "06-days-cairo-alexandria-luxor-express",
    title: "6 Days Cairo, Alexandria & Luxor Express",
    country: "Egypt",
    days: 6, nights: 5, priceFrom: PRICE, image: "/images/egypt-cairo.jpg",
    tag: "Express",
    summary: "An express sweep of Egypt's headline cities — the Pyramids, Alexandria's Mediterranean history and the temples of Luxor.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Cairo", text: "Airport pickup and hotel transfer." },
      { day: "Day 2", title: "Giza & Grand Egyptian Museum", text: "The pyramids, the Sphinx and the Grand Egyptian Museum." },
      { day: "Day 3", title: "Luxor", text: "Fly to Luxor for Karnak and Luxor temples; overnight in Luxor." },
      { day: "Day 4", title: "Valley of the Kings", text: "Royal tombs, Hatshepsut Temple and the Colossi of Memnon; return to Cairo." },
      { day: "Day 5", title: "Alexandria", text: "Roman catacombs, the Qaitbey fortress and the Library of Alexandria." },
      { day: "Day 6", title: "Departure", text: "Optional Old Cairo tour, then transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and all transfers",
      "4 nights Cairo + 1 night Luxor with breakfast",
      "Giza, Grand Egyptian Museum, Karnak & Valley of the Kings",
      "Private guide and air-conditioned transport",
    ],
  },
  {
    slug: "05-days-cairo-alexandria-express",
    title: "5 Days Cairo & Alexandria Express",
    country: "Egypt",
    days: 5, nights: 4, priceFrom: PRICE, image: "/images/egypt-sphinx-2.jpg",
    tag: "Express",
    summary: "The best of the north — Giza, the museums of Cairo, a Nile dinner cruise and the Mediterranean city of Alexandria.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Cairo", text: "Airport pickup and hotel transfer." },
      { day: "Day 2", title: "Pyramids & Museum", text: "Giza, the Sphinx and the Grand Egyptian Museum." },
      { day: "Day 3", title: "Cairo cultural circuit", text: "The Egyptian Museum, Citadel and Khan el-Khalili, then a Nile dinner cruise." },
      { day: "Day 4", title: "Alexandria (optional)", text: "Roman catacombs, Qaitbey fortress and the Library of Alexandria." },
      { day: "Day 5", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and transfers",
      "4 nights Cairo hotel with breakfast",
      "Giza Pyramids & Sphinx with lunch",
      "Egyptian Museum, Citadel & Khan el-Khalili",
      "Nile dinner cruise with live entertainment",
    ],
  },
  {
    slug: "07-days-06-nights-egypt-classic",
    title: "7 Days Egypt Classic",
    country: "Egypt",
    days: 7, nights: 6, priceFrom: 1220, image: "/images/egypt-sphinx.jpg",
    pricing: { doubleUSD: 1220, category: "Bronze (3 / 4 stars)" },
    tag: "Classic",
    summary: "Cairo and Giza with a 3-night Nile cruise from Aswan to Luxor — the essentials in a week.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Cairo", text: "Airport assistance and hotel transfer." },
      { day: "Day 2", title: "Giza & Grand Egyptian Museum", text: "The Great Pyramid, the Sphinx and the new museum." },
      { day: "Day 3", title: "Cairo – Aswan & Philae", text: "Fly to Aswan, board the cruise and visit Philae Temple." },
      { day: "Day 4", title: "Kom Ombo", text: "The crocodile temple with its mummified remains." },
      { day: "Day 5", title: "Luxor", text: "Karnak and Luxor temples with Ramses II statuary." },
      { day: "Day 6", title: "Luxor – Cairo", text: "Return flight to Cairo and overnight." },
      { day: "Day 7", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and transfers",
      "3 nights Cairo + 3 nights Nile cruise (full board)",
      "Giza, Grand Egyptian Museum & Philae",
      "Kom Ombo, Karnak & Luxor temples",
    ],
  },
  {
    slug: "05-days-cairo-luxor-express",
    title: "5 Days Cairo & Luxor Express",
    country: "Egypt",
    days: 5, nights: 4, priceFrom: PRICE, image: "/images/egypt-pyramids-camels.jpg",
    tag: "Express",
    summary: "Two of Egypt's greatest cities in a short break — the Giza plateau and the temples and tombs of Luxor.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Cairo", text: "Airport pickup and hotel transfer." },
      { day: "Day 2", title: "Giza & Grand Egyptian Museum", text: "The pyramids, the Sphinx and the museum; optional Sound & Light show." },
      { day: "Day 3", title: "Luxor", text: "Fly to Luxor for Karnak and Luxor temples; overnight in Luxor." },
      { day: "Day 4", title: "Valley of the Kings", text: "Royal tombs, Hatshepsut Temple and the Colossi of Memnon; return to Cairo." },
      { day: "Day 5", title: "Departure", text: "Optional Old Cairo tour, then transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and transfers",
      "4 nights accommodation with breakfast",
      "Giza, Grand Egyptian Museum & Karnak",
      "Valley of the Kings & Hatshepsut Temple",
    ],
  },
  {
    slug: "05-days-cairo-sinai",
    title: "5 Days Cairo & Sinai",
    country: "Egypt",
    days: 5, nights: 4, priceFrom: PRICE, image: "/images/egypt-cairo.jpg",
    tag: "Cairo & Sinai",
    summary: "The pyramids of Giza paired with a spiritual journey to Mount Sinai and St. Catherine's Monastery.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Cairo", text: "Airport pickup and hotel check-in." },
      { day: "Day 2", title: "Pyramids & Grand Egyptian Museum", text: "The Giza plateau, the Sphinx and the museum." },
      { day: "Day 3", title: "Free day in Cairo", text: "Optional Citadel, Coptic Cairo, Khan el-Khalili or a Nile dinner cruise." },
      { day: "Day 4", title: "Mount Sinai", text: "Travel to St. Catherine, climb Mount Sinai for sunset, overnight in Sinai." },
      { day: "Day 5", title: "St. Catherine's Monastery", text: "The monastery, the Burning Bush and the Well of Moses, then return to Cairo or Taba." },
    ],
    includes: [
      "Airport transfers and hotel pickups",
      "3 nights Cairo + 1 night St. Catherine",
      "Daily breakfast and dinner in St. Catherine",
      "Giza Pyramids & Sphinx and Grand Egyptian Museum",
      "Mount Sinai and St. Catherine's Monastery",
    ],
  },
  {
    slug: "10-days-09-nights-classical-egypt-luxor-aswan",
    title: "10 Days Classical Egypt (Luxor–Aswan)",
    country: "Egypt",
    days: 10, nights: 9, priceFrom: PRICE, image: "/images/egypt-sphinx-2.jpg",
    tag: "Nile Cruise",
    summary: "Cairo's icons with a 4-night Nile cruise sailing Luxor to Aswan, plus optional Alexandria.",
    itinerary: [
      { day: "Day 1", title: "Arrival – Cairo", text: "Airport pickup and hotel transfer." },
      { day: "Day 2", title: "Pyramids & Grand Egyptian Museum", text: "The Giza plateau, the Sphinx and the new museum." },
      { day: "Day 3", title: "Luxor & the Nile", text: "Fly to Luxor, board the cruise and visit Karnak and Luxor temples." },
      { day: "Day 4", title: "Valley of the Kings", text: "Royal tombs, Hatshepsut Temple and the Colossi of Memnon." },
      { day: "Day 5", title: "Edfu & Kom Ombo", text: "Free time in Edfu, then sail to the temple of Kom Ombo." },
      { day: "Day 6", title: "Aswan & Philae", text: "The island temple of Isis at Philae." },
      { day: "Day 7", title: "Return to Cairo", text: "Fly back to Cairo for your hotel." },
      { day: "Day 8", title: "Cairo museums & markets", text: "The Egyptian Museum, Citadel, Khan el-Khalili and Coptic Cairo." },
      { day: "Day 9", title: "Alexandria (optional)", text: "Optional day trip to the catacombs, fortress and Library." },
      { day: "Day 10", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport transfers",
      "4 nights Cairo + 4 nights Nile cruise (full board)",
      "Giza Pyramids, Sphinx & Grand Egyptian Museum",
      "Karnak, Valley of the Kings & Hatshepsut Temple",
      "Kom Ombo & Philae temples",
    ],
  },
  {
    slug: "10-days-classic-red-sea",
    title: "10 Days Classic & Red Sea",
    country: "Egypt",
    days: 10, nights: 9, priceFrom: PRICE, image: "/images/red-sea.jpg",
    tag: "Classic & Red Sea",
    summary: "Ancient Egypt and a Nile cruise, followed by two free days on the Red Sea in Hurghada.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Cairo", text: "Airport assistance and hotel transfer." },
      { day: "Day 2", title: "Giza & Grand Egyptian Museum", text: "The pyramids, the Sphinx and the museum." },
      { day: "Day 3", title: "Cairo – Aswan", text: "Fly to Aswan, visit Philae and board your Nile cruise." },
      { day: "Day 4", title: "Kom Ombo", text: "The crocodile-god temple; optional Abu Simbel." },
      { day: "Day 5", title: "Luxor", text: "Karnak and Luxor temples." },
      { day: "Day 6", title: "Luxor – Hurghada", text: "Transfer to the Red Sea resort of Hurghada." },
      { day: "Days 7–8", title: "Red Sea leisure", text: "Two free days for the beach, reefs and water sports." },
      { day: "Day 9", title: "Hurghada – Cairo", text: "Return to Cairo for your final night." },
      { day: "Day 10", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport transfers",
      "Cairo hotel + Nile cruise (full board) + Hurghada resort",
      "Giza, Grand Egyptian Museum & Philae",
      "Kom Ombo, Karnak & Luxor temples",
      "Free leisure days on the Red Sea",
    ],
  },
  {
    slug: "08-days-cairo-luxor-red-sea",
    title: "8 Days Cairo, Luxor & Red Sea",
    country: "Egypt",
    days: 8, nights: 7, priceFrom: PRICE, image: "/images/red-sea.jpg",
    tag: "Red Sea",
    summary: "Pharaonic Cairo and Luxor, then relax on the Red Sea coast at Hurghada.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Cairo", text: "Airport assistance and hotel transfer." },
      { day: "Day 2", title: "Giza & Grand Egyptian Museum", text: "The pyramids, the Sphinx and the museum." },
      { day: "Day 3", title: "Luxor", text: "Fly to Luxor for Karnak and Luxor temples." },
      { day: "Day 4", title: "Valley of the Kings", text: "Royal tombs, Hatshepsut Temple and the Colossi of Memnon." },
      { day: "Day 5", title: "Luxor – Hurghada", text: "Transfer to the Red Sea for free time and dinner." },
      { day: "Days 6–7", title: "Red Sea leisure", text: "Two free days for the beach and water sports." },
      { day: "Day 8", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and transfers",
      "3 nights Cairo, 1 Luxor, 3 nights Hurghada",
      "Giza, Grand Egyptian Museum, Karnak & Valley of the Kings",
      "Red Sea half-board resort stay",
    ],
  },
  {
    slug: "10-days-classic-egypt-under-sail",
    title: "10 Days Classic Egypt Under Sail",
    country: "Egypt",
    days: 10, nights: 9, priceFrom: PRICE, image: "/images/egypt-pyramid.jpg",
    tag: "Dahabiya",
    summary: "Cairo's pyramids with a 3-night traditional dahabiya sail through Aswan, Kom Ombo, Edfu and Luxor.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Cairo", text: "Airport pickup and hotel transfer." },
      { day: "Day 2", title: "Giza & the Sphinx", text: "The Giza plateau, then fly to Aswan." },
      { day: "Day 3", title: "Philae & the dahabiya", text: "Philae Temple, board the dahabiya, visit Kom Ombo and Gebel el-Silsila." },
      { day: "Day 4", title: "Edfu", text: "The falcon temple of Horus by carriage, sailing toward Luxor." },
      { day: "Day 5", title: "El Kab & Esna", text: "Ancient Nekheb, then sail to Esna." },
      { day: "Day 6", title: "Luxor temples", text: "Karnak and Luxor temples; hotel check-in." },
      { day: "Day 7", title: "Valley of the Kings", text: "Royal tombs, Hatshepsut and Memnon; return to Cairo." },
      { day: "Day 8", title: "Free day in Cairo", text: "Optional Islamic Cairo, Coptic Cairo and the bazaar." },
      { day: "Day 9", title: "Alexandria (optional)", text: "Optional day trip to the catacombs and Qaitbey fortress." },
      { day: "Day 10", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and transfers",
      "Cairo hotel + 3-night dahabiya (full board)",
      "Giza, Philae, Kom Ombo & Edfu",
      "Karnak, Valley of the Kings & Hatshepsut Temple",
    ],
  },
  {
    slug: "11-days-egypt-under-sail",
    title: "11 Days Egypt Under Sail",
    country: "Egypt",
    days: 11, nights: 10, priceFrom: PRICE, image: "/images/egypt-pyramids-camels.jpg",
    tag: "Dahabiya",
    summary: "An extended dahabiya adventure — Cairo, Luxor, a 4-night sail, Aswan and Alexandria.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Cairo", text: "Airport pickup and hotel check-in." },
      { day: "Day 2", title: "Giza Pyramids & Sphinx", text: "The Giza plateau and the Sphinx." },
      { day: "Day 3", title: "Luxor temples", text: "Fly to Luxor for Karnak and Luxor temples." },
      { day: "Day 4", title: "Valley of the Kings & embarkation", text: "Royal tombs and Hatshepsut, then board the dahabiya at Esna." },
      { day: "Day 5", title: "Edfu", text: "El Kab and the Temple of Horus at Edfu." },
      { day: "Day 6", title: "Gebel el-Silsila", text: "Rock temples, anchoring at Maneha Island." },
      { day: "Day 7", title: "Kom Ombo & Daraw", text: "The dual temple and the famous Daraw market." },
      { day: "Day 8", title: "Aswan & Philae", text: "The island temple of Isis, then fly to Cairo." },
      { day: "Day 9", title: "Cairo (optional)", text: "Optional Islamic Cairo and Khan el-Khalili." },
      { day: "Day 10", title: "Alexandria", text: "Catacombs, fortress and the modern Library." },
      { day: "Day 11", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and transfers",
      "5 nights hotels + 4-night dahabiya (full board)",
      "Giza, Karnak & Luxor temples",
      "Valley of the Kings, Edfu & Kom Ombo",
      "Philae Temple and Daraw market",
    ],
  },
  {
    slug: "07-days-dahabiya-luxor-aswan-trip",
    title: "7 Days Dahabiya Luxor & Aswan",
    country: "Egypt",
    days: 7, nights: 6, priceFrom: PRICE, image: "/images/egypt-sphinx-2.jpg",
    tag: "Dahabiya",
    summary: "Luxor's temples and tombs, then a 5-night dahabiya sail down to Aswan.",
    itinerary: [
      { day: "Day 1", title: "Luxor – Karnak", text: "Arrival and the Karnak and Luxor temples." },
      { day: "Day 2", title: "West Bank – Esna", text: "Valley of the Kings, Hatshepsut and Memnon, then board and sail to El Hegz Island." },
      { day: "Day 3", title: "Edfu – El Kab", text: "El Kab and the Temple of Horus at Edfu by carriage." },
      { day: "Day 4", title: "Gebel el-Silsila", text: "Rock temples and quarries, sailing to Maneha Island." },
      { day: "Day 5", title: "Kom Ombo – Daraw – Aswan", text: "Kom Ombo temple and Daraw market, then Aswan." },
      { day: "Day 6", title: "Aswan – Philae", text: "Philae Temple and a free afternoon aboard." },
      { day: "Day 7", title: "Departure", text: "Breakfast and transfer for your flight." },
    ],
    includes: [
      "Meet & assist and all transfers",
      "1 night Luxor hotel + 5-night dahabiya (full board)",
      "Karnak, Valley of the Kings & Hatshepsut Temple",
      "Edfu by carriage, Kom Ombo & Daraw market",
      "Philae Temple",
    ],
  },
  {
    slug: "06-days-dahabiya-luxor-trip",
    title: "6 Days Dahabiya & Luxor",
    country: "Egypt",
    days: 6, nights: 5, priceFrom: PRICE, image: "/images/egypt-pyramid.jpg",
    tag: "Dahabiya",
    summary: "Luxor's icons and a 4-night dahabiya sail through Edfu, Kom Ombo and Aswan.",
    itinerary: [
      { day: "Day 1", title: "Luxor – Karnak", text: "Arrival and the Karnak and Luxor temples." },
      { day: "Day 2", title: "West Bank – Esna", text: "Valley of the Kings, Hatshepsut and Memnon, then board and sail to El Hegz Island." },
      { day: "Day 3", title: "Edfu – El Kab", text: "El Kab and the Temple of Horus at Edfu by carriage." },
      { day: "Day 4", title: "Gebel el-Silsila", text: "Rock temples and quarries, sailing to Maneha Island." },
      { day: "Day 5", title: "Kom Ombo – Daraw – Aswan", text: "Kom Ombo temple and Daraw market, then Aswan." },
      { day: "Day 6", title: "Aswan – Philae", text: "Philae Temple, then transfer for departure." },
    ],
    includes: [
      "Meet & assist and all transfers",
      "1 night Luxor hotel + 4-night dahabiya (full board)",
      "Karnak, Valley of the Kings & Hatshepsut Temple",
      "Edfu by carriage, Kom Ombo & Daraw market",
      "Philae Temple",
    ],
  },
  {
    slug: "06-days-dahabiya-trip-esna-aswan",
    title: "6 Days Dahabiya Esna–Aswan",
    country: "Egypt",
    days: 6, nights: 5, priceFrom: PRICE, image: "/images/egypt-pyramid.jpg",
    tag: "Dahabiya",
    summary: "A pure 5-night dahabiya sailing from Esna to Aswan, through temples, islands and river villages.",
    itinerary: [
      { day: "Day 1", title: "Esna – El Hegz Island", text: "Transfer from Luxor, board the dahabiya and sail to El Hegz Island." },
      { day: "Day 2", title: "Edfu – El Kab", text: "El Kab, then the Temple of Horus at Edfu by carriage." },
      { day: "Day 3", title: "Gebel el-Silsila", text: "Rock temples and quarries, sailing to Maneha Island." },
      { day: "Day 4", title: "Kom Ombo – Daraw – Aswan", text: "Kom Ombo temple, Daraw market, then Aswan." },
      { day: "Day 5", title: "Aswan – Philae", text: "Philae Temple and overnight in Aswan." },
      { day: "Day 6", title: "Departure", text: "Breakfast and transfer for your flight." },
    ],
    includes: [
      "Meet & assist and transfers (Luxor–Esna / Aswan)",
      "5-night dahabiya Nile cruise (full board)",
      "Edfu by horse carriage",
      "Kom Ombo temple & Daraw market",
      "Philae Temple and guided sailing",
    ],
  },
  {
    slug: "05-days-dahabiya-trip-esna-aswan",
    title: "5 Days Dahabiya Esna–Aswan",
    country: "Egypt",
    days: 5, nights: 4, priceFrom: PRICE, image: "/images/egypt-pyramid.jpg",
    tag: "Dahabiya",
    summary: "A short 4-night dahabiya cruise from Esna to Aswan aboard a traditional sailing boat.",
    itinerary: [
      { day: "Day 1", title: "Esna – El Hegz Island", text: "Transfer from Luxor, board and sail to El Hegz Island." },
      { day: "Day 2", title: "Edfu – El Kab", text: "El Kab, then the Temple of Horus at Edfu by carriage." },
      { day: "Day 3", title: "Gebel el-Silsila", text: "Rock-cut chapels and quarries, sailing to Maneha Island." },
      { day: "Day 4", title: "Kom Ombo – Daraw – Aswan", text: "Kom Ombo temple and Daraw market, arriving in Aswan." },
      { day: "Day 5", title: "Aswan – Philae", text: "Philae Temple, then transfer for departure." },
    ],
    includes: [
      "Meet & assist and transfers",
      "4-night dahabiya Nile cruise (full board)",
      "Edfu by horse carriage",
      "Kom Ombo temple & Daraw market",
      "Philae Temple",
    ],
  },
  {
    slug: "08-days-07-nights-egypt-classic-under-sail",
    title: "8 Days Egypt Classic Under Sail",
    country: "Egypt",
    days: 8, nights: 7, priceFrom: PRICE, image: "/images/egypt-sphinx.jpg",
    tag: "Dahabiya",
    summary: "Cairo's pyramids with a 3-night dahabiya sail from Aswan to Luxor and the Valley of the Kings.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Cairo", text: "Airport transfer and hotel check-in." },
      { day: "Day 2", title: "Giza & the Sphinx", text: "The Giza plateau, then fly to Aswan." },
      { day: "Day 3", title: "Aswan & the dahabiya", text: "Philae, board the dahabiya, Kom Ombo and Gebel el-Silsila." },
      { day: "Day 4", title: "Edfu", text: "The falcon temple of Horus by carriage." },
      { day: "Day 5", title: "El Kab & Esna", text: "Ancient Nekheb, then sail to Esna." },
      { day: "Day 6", title: "Luxor temples", text: "Karnak and Luxor temples; hotel check-in." },
      { day: "Day 7", title: "Valley of the Kings", text: "Royal tombs, Hatshepsut and Memnon; fly to Cairo." },
      { day: "Day 8", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and transfers",
      "3 nights Cairo + 3-night dahabiya (full board)",
      "Giza, Philae, Kom Ombo & Edfu",
      "Karnak, Valley of the Kings & Hatshepsut Temple",
    ],
  },
  {
    slug: "15-days-super-mega-promotion-in-dahabiya",
    title: "15 Days Grand Egypt in Dahabiya",
    country: "Egypt",
    days: 15, nights: 14, priceFrom: PRICE, image: "/images/egypt-pyramids-camels.jpg",
    tag: "Grand Tour",
    summary: "The ultimate Egypt — pyramids, a dahabiya Nile sail, the Red Sea, Alexandria and the remote Siwa Oasis.",
    itinerary: [
      { day: "Day 1", title: "Arrival", text: "Cairo airport transfer and overnight." },
      { day: "Day 2", title: "Pyramids", text: "Giza, the Sphinx and the Papyrus Institute; fly to Aswan." },
      { day: "Day 3", title: "Aswan – Gebel el-Silsila", text: "Philae, board the dahabiya, Kom Ombo and Gebel el-Silsila." },
      { day: "Day 4", title: "Edfu", text: "The Temple of Horus by carriage, sailing on." },
      { day: "Day 5", title: "El Kab & Esna", text: "El Kab, then sail to Esna." },
      { day: "Day 6", title: "Luxor temples", text: "Karnak and Luxor temples; hotel overnight." },
      { day: "Day 7", title: "West Bank & Hurghada", text: "Valley of the Kings and Hatshepsut, then transfer to the Red Sea." },
      { day: "Days 8–9", title: "Hurghada leisure", text: "Two free days on the Red Sea." },
      { day: "Day 10", title: "Return to Cairo", text: "Transfer to Cairo and overnight." },
      { day: "Day 11", title: "Alexandria", text: "Catacombs, Bibliotheca Alexandrina and Qaitbey Citadel." },
      { day: "Day 12", title: "Siwa Oasis", text: "Transfer to Siwa, the Shali fortress and Fatnas Island." },
      { day: "Day 13", title: "Siwa exploration", text: "The Oracle Temple, Cleopatra's Spring and a desert safari." },
      { day: "Day 14", title: "Return to Cairo", text: "Journey back to Cairo and overnight." },
      { day: "Day 15", title: "Departure", text: "Transfer to Cairo airport." },
    ],
    includes: [
      "Airport meet & assist and all transfers",
      "Cairo, Luxor, Hurghada & Siwa stays + 3-night dahabiya",
      "Giza, Philae, Kom Ombo, Edfu, Karnak & Valley of the Kings",
      "Alexandria tour and Siwa Oasis desert safari",
    ],
  },

  /* ----------------------------- DUBAI ----------------------------- */
  {
    slug: "05-days-04-nights-dubai-abu-dhabi",
    title: "5 Days Dubai & Abu Dhabi",
    country: "Dubai",
    days: 5, nights: 4, priceFrom: PRICE, image: "/images/uae-mosque.jpg",
    tag: "Best Seller", featured: true,
    summary: "Dubai's landmarks and a dhow dinner cruise, a red-dune desert safari, and a full day in Abu Dhabi with the Grand Mosque.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Dubai", text: "Airport assistance, hotel transfer and dinner." },
      { day: "Day 2", title: "Dubai city tour & dhow cruise", text: "The souks, Dubai Museum, Jumeirah Mosque, Burj Al Arab and Burj Khalifa, then a creek dinner cruise." },
      { day: "Day 3", title: "Desert safari", text: "Dune drive, sunset photos and a desert-camp BBQ with entertainment." },
      { day: "Day 4", title: "Abu Dhabi", text: "The Sheikh Zayed Grand Mosque, Emirates Palace and Ferrari World." },
      { day: "Day 5", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and all transfers",
      "4 nights accommodation with breakfast",
      "Dubai city tour with museum and souks",
      "2-hour dhow creek dinner cruise",
      "Desert safari + Abu Dhabi & Grand Mosque tour",
    ],
  },
  {
    slug: "dubai-03-days-02-nights",
    title: "3 Days Dubai",
    country: "Dubai",
    days: 3, nights: 2, priceFrom: PRICE, image: "/images/dubai-skyline.jpg",
    tag: "City Break", featured: true,
    summary: "A short Dubai escape with a red-dune desert safari, BBQ dinner and live entertainment.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Dubai", text: "Airport assistance and hotel transfer." },
      { day: "Day 2", title: "Desert safari with dinner", text: "Land Cruiser dune drive, Arabian sunset, camp BBQ and a belly-dance show." },
      { day: "Day 3", title: "Departure", text: "Breakfast and transfer to Dubai airport." },
    ],
    includes: [
      "Airport meet & assist and all transfers",
      "2 nights accommodation with breakfast",
      "Desert safari with BBQ dinner",
      "Dune bashing and sunset stop",
      "Live belly-dance show, henna and refreshments",
    ],
  },
  {
    slug: "8-days-7-nights-dubai-and-ferrari-bronze-program",
    title: "8 Days Dubai & Ferrari Bronze",
    country: "Dubai",
    days: 8, nights: 7, priceFrom: PRICE, image: "/images/dubai-burj-al-arab.jpg",
    tag: "Best Seller", featured: true,
    summary: "The full Dubai and Abu Dhabi with a city tour, dhow cruise, desert safari and Ferrari World Bronze entry.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Dubai", text: "Airport pickup and hotel check-in." },
      { day: "Day 2", title: "Dubai city tour", text: "The souks, Dubai Museum, Jumeirah Mosque, Burj Al Arab and Burj Khalifa." },
      { day: "Day 3", title: "Dhow cruise dinner", text: "A 2-hour dhow cruise on Dubai Creek with dinner." },
      { day: "Day 4", title: "Desert safari", text: "Dune bashing, camp BBQ, belly dance, sandboarding and henna." },
      { day: "Day 5", title: "Abu Dhabi", text: "The Sheikh Zayed Grand Mosque, Corniche, Emirates Palace and lunch." },
      { day: "Day 6", title: "Ferrari World (Bronze)", text: "A full day at Ferrari World Abu Dhabi with Bronze entry." },
      { day: "Day 7", title: "Return to Dubai", text: "Transfer back to Dubai for the night." },
      { day: "Day 8", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and all transfers",
      "7 nights accommodation with breakfast",
      "Dubai city tour, souks and abra ride",
      "Dhow dinner cruise + desert safari",
      "Abu Dhabi tour and Ferrari World Bronze ticket",
    ],
  },
  {
    slug: "dubai-04-days-03-nights-dubai-express",
    title: "4 Days Dubai Express",
    country: "Dubai",
    days: 4, nights: 3, priceFrom: PRICE, image: "/images/dubai-beach.jpg",
    tag: "Express",
    summary: "Dubai's highlights in a long weekend — a city tour of the icons and a desert safari with dinner.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Dubai", text: "Airport greeting and hotel transfer." },
      { day: "Day 2", title: "Dubai city tour", text: "Deira souks, Dubai Museum, Jumeirah Mosque, Burj Al Arab and Burj Khalifa." },
      { day: "Day 3", title: "Desert safari with dinner", text: "Dune adventure, sunset, camp BBQ and a belly-dance show." },
      { day: "Day 4", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and all transfers",
      "3 nights accommodation with breakfast",
      "Half-day Dubai city tour with museum and souks",
      "Desert safari with BBQ dinner and entertainment",
      "Sandboarding, henna and refreshments",
    ],
  },
  {
    slug: "05-days-04-nights-dubai",
    title: "5 Days Dubai",
    country: "Dubai",
    days: 5, nights: 4, priceFrom: PRICE, image: "/images/dubai-burj-al-arab.jpg",
    tag: "Classic",
    summary: "The complete Dubai — a city tour, dhow dinner cruise, desert safari and a day in Abu Dhabi.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Dubai", text: "Airport pickup, hotel transfer and dinner." },
      { day: "Day 2", title: "City tour & dhow dinner", text: "Spice and Gold Souks, museum, Jumeirah Mosque, Burj Al Arab and Burj Khalifa, then a dhow cruise." },
      { day: "Day 3", title: "Desert safari", text: "Land Cruiser dunes, Arabian sunset, BBQ, belly dance, sandboarding and henna." },
      { day: "Day 4", title: "Abu Dhabi", text: "The Sheikh Zayed Grand Mosque, Emirates Palace and Ferrari World." },
      { day: "Day 5", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and all transfers",
      "4 nights accommodation with breakfast",
      "Dubai city tour with museum and souks",
      "2-hour dhow creek dinner cruise",
      "Desert safari + Abu Dhabi & Grand Mosque tour",
    ],
  },
  {
    slug: "06-days-05-nights-dubai-stars-program",
    title: "6 Days Dubai Stars",
    country: "Dubai",
    days: 6, nights: 5, priceFrom: PRICE, image: "/images/dubai-skyline.jpg",
    tag: "Dubai Stars",
    summary: "A relaxed six days across Dubai and Abu Dhabi — old-town tour, Grand Mosque, a Bedouin desert safari and a dhow dinner cruise.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Dubai", text: "Airport assistance and hotel transfer." },
      { day: "Day 2", title: "Dubai city tour", text: "Jumeirah Mosque, Al Fahidi Fort, an abra ride and the traditional souks." },
      { day: "Day 3", title: "Abu Dhabi", text: "The Sheikh Zayed Grand Mosque, Emirates Palace and Ferrari World." },
      { day: "Day 4", title: "Desert safari", text: "A 4x4 desert adventure, camel farm, sunset and a Bedouin-camp BBQ." },
      { day: "Day 5", title: "Dhow cruise dinner", text: "An evening dhow dinner cruise along Dubai Creek." },
      { day: "Day 6", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and all transfers",
      "5 nights accommodation with breakfast",
      "Dubai city tour with Al Fahidi Fort and abra ride",
      "Abu Dhabi tour with the Grand Mosque",
      "Desert safari + dhow dinner cruise",
    ],
  },

  /* ---------------------------- JORDAN ----------------------------- */
  {
    slug: "8-days-7-nights-complete-jordan",
    title: "8 Days Complete Jordan",
    country: "Jordan",
    days: 8, nights: 7, priceFrom: PRICE, image: "/images/jordan-petra.jpg",
    tag: "Best Seller", featured: true,
    summary: "Jordan end to end — Amman, Jerash, the Dead Sea, Petra, Wadi Rum and Aqaba.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Amman", text: "Airport assistance, visa help and hotel transfer." },
      { day: "Day 2", title: "Amman, Jerash & Ajloun", text: "The capital's landmarks, Roman Jerash and the fortress of Ajloun." },
      { day: "Day 3", title: "Dead Sea", text: "Float on the lowest point on earth." },
      { day: "Day 4", title: "Madaba, Mt. Nebo & Petra", text: "The mosaic map, Moses's viewpoint and Shobak Castle en route to Petra." },
      { day: "Day 5", title: "Petra full day", text: "The Rose City — the Treasury, the Royal Tombs and more." },
      { day: "Day 6", title: "Little Petra, Wadi Rum & Aqaba", text: "Little Petra, a 4x4 desert safari, then Aqaba." },
      { day: "Day 7", title: "Aqaba – Amman", text: "A free morning in Aqaba, then transfer to Amman." },
      { day: "Day 8", title: "Departure", text: "Transfer to the airport for your flight." },
    ],
    includes: [
      "Airport meet & assist and visa assistance",
      "7 nights accommodation with breakfast & dinners",
      "Amman, Jerash & Ajloun Castle",
      "Full-day Petra and the Dead Sea",
      "Wadi Rum 4x4 desert safari",
    ],
  },
  {
    slug: "7-days-6-nights-legends-of-jordan",
    title: "7 Days Legends of Jordan",
    country: "Jordan",
    days: 7, nights: 6, priceFrom: PRICE, image: "/images/jordan-monastery.jpg",
    tag: "Best Seller", featured: true,
    summary: "Amman's Roman sites, the Dead Sea, Petra and a Wadi Rum desert safari in a week.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Amman", text: "Airport assistance, visa help and hotel transfer." },
      { day: "Day 2", title: "Amman, Jerash & Ajloun", text: "The Citadel and Roman Theatre, Jerash's Decapolis ruins and Ajloun Castle." },
      { day: "Day 3", title: "Dead Sea", text: "Float and relax at the Dead Sea, then return to Amman." },
      { day: "Day 4", title: "Madaba, Mt. Nebo & Petra", text: "St. George's Church, Mount Nebo and Shobak Castle en route to Petra." },
      { day: "Day 5", title: "Petra full day", text: "The Treasury, the Royal Tombs and the Nabatean capital." },
      { day: "Day 6", title: "Little Petra & Wadi Rum", text: "Little Petra, then a 4x4 Bedouin desert safari." },
      { day: "Day 7", title: "Departure", text: "Breakfast and transfer to the airport." },
    ],
    includes: [
      "Airport meet & assist and visa assistance",
      "6 nights accommodation with breakfast & dinners",
      "Amman, Jerash & Ajloun Castle",
      "Full-day Petra and the Dead Sea",
      "Madaba, Mt. Nebo & Wadi Rum 4x4 safari",
    ],
  },
  {
    slug: "8-days-7-nights-the-wadi-rum-desert",
    title: "8 Days The Wadi Rum Desert",
    country: "Jordan",
    days: 8, nights: 7, priceFrom: PRICE, image: "/images/jordan-wadirum.jpg",
    tag: "Best Seller", featured: true,
    summary: "Jordan's icons with the desert at its heart — Amman, the Dead Sea, Petra and a 4x4 safari through Wadi Rum.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Amman", text: "Airport assistance, visa help and hotel transfer." },
      { day: "Day 2", title: "Amman, Jerash & Ajloun", text: "The capital, Roman Jerash and Ajloun Castle." },
      { day: "Day 3", title: "Dead Sea", text: "Float on the Dead Sea, 400m below sea level." },
      { day: "Day 4", title: "Madaba, Mt. Nebo & Petra", text: "The mosaic map, Mount Nebo and Shobak Castle en route to Petra." },
      { day: "Day 5", title: "Petra full day", text: "The Rose City and its famous Treasury." },
      { day: "Day 6", title: "Little Petra & Wadi Rum", text: "Little Petra, then a 4x4 desert safari with Bedouin guides." },
      { day: "Day 7", title: "Return to Amman", text: "Transfer back to Amman with dinner." },
      { day: "Day 8", title: "Departure", text: "Transfer to the airport for your flight." },
    ],
    includes: [
      "Airport meet & assist and visa assistance",
      "7 nights accommodation with breakfast & dinners",
      "Amman, Jerash & Ajloun Castle",
      "Full-day Petra and the Dead Sea",
      "Wadi Rum 4x4 desert safari",
    ],
  },
  {
    slug: "8-days-8-nights-wadi-rum-desert-and-the-dead-sea",
    title: "8 Days Wadi Rum & the Dead Sea",
    country: "Jordan",
    days: 8, nights: 7, priceFrom: PRICE, image: "/images/jordan-wadirum.jpg",
    tag: "Desert & Dead Sea",
    summary: "The classic loop plus an overnight Bedouin camp in Wadi Rum, with Petra, the Dead Sea and Amman.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Amman", text: "Airport assistance, visa help and hotel transfer." },
      { day: "Day 2", title: "Amman, Jerash & Ajloun", text: "The capital, Roman Jerash and Ajloun Castle." },
      { day: "Day 3", title: "Dead Sea", text: "Float on the Dead Sea, the lowest point on earth." },
      { day: "Day 4", title: "Madaba, Mt. Nebo & Petra", text: "St. George's Church, Mount Nebo and Shobak Castle en route to Petra." },
      { day: "Day 5", title: "Petra full day", text: "The Treasury, Royal Tombs and Coloured Tombs." },
      { day: "Day 6", title: "Little Petra & Wadi Rum", text: "Little Petra, a 4x4 safari and an overnight desert camp." },
      { day: "Day 7", title: "Wadi Rum – Amman", text: "Return to Amman for your final night." },
      { day: "Day 8", title: "Departure", text: "Transfer to the airport for your flight." },
    ],
    includes: [
      "Airport meet & assist and visa assistance",
      "7 nights incl. an overnight Wadi Rum camp",
      "Breakfast & dinners daily",
      "Full-day Petra and the Dead Sea",
      "Jerash, Ajloun, Madaba & Mt. Nebo",
    ],
  },
  {
    slug: "8-days-7-nights-jordan-and-aqaba",
    title: "8 Days Jordan & Aqaba",
    country: "Jordan",
    days: 8, nights: 7, priceFrom: PRICE, image: "/images/red-sea.jpg",
    tag: "Jordan & Aqaba",
    summary: "Jordan's highlights finished with leisure time on the Red Sea at Aqaba.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Amman", text: "Airport assistance, visa help and hotel transfer." },
      { day: "Day 2", title: "Amman, Jerash & Ajloun", text: "The capital, Roman Jerash and Ajloun Castle." },
      { day: "Day 3", title: "Dead Sea", text: "Float on the Dead Sea, then return to Amman." },
      { day: "Day 4", title: "Madaba, Mt. Nebo & Petra", text: "The mosaic map, Mount Nebo and Shobak Castle en route to Petra." },
      { day: "Day 5", title: "Petra full day", text: "The Rose City and its Treasury." },
      { day: "Day 6", title: "Little Petra, Wadi Rum & Aqaba", text: "Little Petra, a 4x4 desert safari, then Aqaba." },
      { day: "Day 7", title: "Aqaba – Amman", text: "A free day in Aqaba, then transfer to Amman." },
      { day: "Day 8", title: "Departure", text: "Transfer to the airport for your flight." },
    ],
    includes: [
      "Airport meet & assist and visa assistance",
      "7 nights in Amman, Petra & Aqaba (breakfast & dinners)",
      "Amman, Jerash & Ajloun Castle",
      "Full-day Petra and the Dead Sea",
      "Wadi Rum 4x4 safari and free time in Aqaba",
    ],
  },
  {
    slug: "8-days-7-night-legends-of-jordan",
    title: "8 Days Legends of Jordan",
    country: "Jordan",
    days: 8, nights: 7, priceFrom: PRICE, image: "/images/jordan-monastery.jpg",
    tag: "Legends",
    summary: "An unhurried eight days through Jordan's Roman ruins, the Dead Sea, Petra and Wadi Rum.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Amman", text: "Visa formalities, hotel transfer and dinner." },
      { day: "Day 2", title: "Amman, Jerash & Ajloun", text: "The capital, Roman Jerash and Ajloun Castle." },
      { day: "Day 3", title: "Dead Sea", text: "Float and relax at the Dead Sea." },
      { day: "Day 4", title: "Madaba, Mt. Nebo & Petra", text: "St. George's Church, Mount Nebo and Shobak Castle en route to Petra." },
      { day: "Day 5", title: "Petra full day", text: "The Treasury, Coloured Tombs and Royal Tombs." },
      { day: "Day 6", title: "Little Petra & Wadi Rum", text: "Little Petra, then a 4x4 Bedouin desert safari." },
      { day: "Day 7", title: "Free day in Amman", text: "A free day to explore or relax in the capital." },
      { day: "Day 8", title: "Departure", text: "Transfer to the airport for your flight." },
    ],
    includes: [
      "Airport meet & assist and visa assistance",
      "7 nights in Amman and Petra (breakfast & dinners)",
      "Amman, Jerash & Ajloun Castle",
      "Full-day Petra and the Dead Sea",
      "Madaba, Mt. Nebo & Wadi Rum 4x4 safari",
    ],
  },
  {
    slug: "extensions-in-jordan-5-days-4-nights",
    title: "Jordan Extension — 5 Days",
    country: "Jordan",
    days: 5, nights: 4, priceFrom: PRICE, image: "/images/jordan-petra.jpg",
    tag: "Extension",
    summary: "A compact add-on to any trip — Petra, Little Petra and a Wadi Rum desert safari via Madaba and Mt. Nebo.",
    itinerary: [
      { day: "Day 1", title: "Arrival in Amman", text: "Airport assistance, visa help and hotel transfer." },
      { day: "Day 2", title: "Amman – Petra", text: "St. George's Church, Mount Nebo and Shobak Castle en route to Petra." },
      { day: "Day 3", title: "Petra full day", text: "The Treasury, Coloured Tombs and Royal Tombs." },
      { day: "Day 4", title: "Little Petra & Wadi Rum", text: "Little Petra, then a 4x4 desert safari." },
      { day: "Day 5", title: "Departure", text: "Transfer for departure (optional extra Amman night)." },
    ],
    includes: [
      "Airport meet & assist and visa processing",
      "All ground transfers",
      "3 nights accommodation with breakfast & dinners",
      "Full-day Petra and Little Petra",
      "Madaba, Mt. Nebo & Wadi Rum 4x4 safari",
    ],
  },
];

export function getTour(slug: string) {
  return tours.find((t) => t.slug === slug);
}

export const tourCountries: Tour["country"][] = ["Egypt", "Jordan", "Dubai"];

/** Cities/landmarks detected for a tour's route line, in order of appearance. */
const ROUTE_TOKENS: [string, RegExp][] = [
  ["Cairo", /\bcairo\b/i],
  ["Giza", /\bgiza\b/i],
  ["Memphis", /\bmemphis\b/i],
  ["Saqqara", /\bsaqqara\b/i],
  ["Dahshur", /\bdahshur\b/i],
  ["Alexandria", /\balexandria\b/i],
  ["Aswan", /\baswan\b/i],
  ["Kom Ombo", /\bkom ombo\b/i],
  ["Edfu", /\bedfu\b/i],
  ["Esna", /\besna\b/i],
  ["Luxor", /\bluxor\b/i],
  ["Abu Simbel", /\babu simbel\b/i],
  ["Hurghada", /\bhurghada\b/i],
  ["Sinai", /\bsinai\b/i],
  ["St. Catherine", /\bst\.? ?catherine|saint catherine\b/i],
  ["Siwa", /\bsiwa\b/i],
  ["Amman", /\bamman\b/i],
  ["Jerash", /\bjerash\b/i],
  ["Dead Sea", /\bdead sea\b/i],
  ["Petra", /\bpetra\b/i],
  ["Wadi Rum", /\bwadi rum\b/i],
  ["Aqaba", /\baqaba\b/i],
  ["Dubai", /\bdubai\b/i],
  ["Abu Dhabi", /\babu dhabi\b/i],
];

/** Builds a concise "Cairo · Luxor · Aswan" route line from the itinerary. */
export function tourRoute(t: Tour): string {
  const hay = t.itinerary.map((s) => `${s.title} ${s.text}`).join(" ") + " " + t.summary;
  const found: { label: string; idx: number }[] = [];
  for (const [label, re] of ROUTE_TOKENS) {
    const m = hay.match(re);
    if (m && m.index != null) found.push({ label, idx: m.index });
  }
  found.sort((a, b) => a.idx - b.idx);
  return found.slice(0, 5).map((f) => f.label).join(" · ");
}

/** Duration buckets for the hero tour-finder. */
export type NightsBucket = "short" | "mid" | "long";
export function matchesNights(nights: number, bucket: NightsBucket): boolean {
  if (bucket === "short") return nights <= 4;
  if (bucket === "mid") return nights >= 5 && nights <= 7;
  return nights >= 8;
}
export const nightsBucketLabel: Record<NightsBucket, string> = {
  short: "Short break (1–4 nights)",
  mid: "A week (5–7 nights)",
  long: "Grand tour (8+ nights)",
};
