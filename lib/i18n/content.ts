import {
  destinations as enDestinations,
  tours as enTours,
  type Destination,
  type Tour,
} from "@/lib/data";
import type { Locale } from "@/i18n/routing";
import { tourI18n } from "@/lib/i18n/tours.generated";

/* -------------------------------------------------------------------------- */
/*  Destination content translations (English is the base in lib/data.ts).    */
/*  Missing fields fall back to English.                                       */
/* -------------------------------------------------------------------------- */

type DestOverride = Partial<
  Pick<Destination, "name" | "kicker" | "blurb" | "intro" | "highlights" | "experiences" | "bestTime" | "idealTrip">
>;

const destI18n: Partial<Record<Locale, Record<string, DestOverride>>> = {
  es: {
    egypt: {
      name: "Egipto",
      kicker: "Tierra de los faraones",
      blurb: "Siete mil años de civilización, desde la meseta de Guiza hasta una dahabiya privada navegando por el Nilo.",
      intro: "Egipto es donde nació Alta Vida. Conocemos a los guardianes de las tumbas, a los capitanes del río y a los chefs de la ciudad vieja, y abrimos esas puertas para ti. Contempla las Pirámides al amanecer antes de las multitudes, navega el Nilo sin prisa y recorre templos iluminados solo por antorchas.",
      highlights: [
        { title: "La meseta de Guiza", text: "Acceso privado y temprano a las Pirámides y la Gran Esfinge con un egiptólogo." },
        { title: "El Nilo en dahabiya", text: "Un velero artesanal para una docena de huéspedes — de Asuán a Luxor, como viajaban los faraones." },
        { title: "Luxor y el Valle de los Reyes", text: "Karnak, Hatshepsut y tumbas reales con guía privado y acceso sin colas." },
        { title: "El Cairo antiguo", text: "El Cairo islámico, el bazar de Khan el-Khalili y el Gran Museo Egipcio." },
      ],
      experiences: [
        "Globo aerostático al amanecer sobre la orilla oeste de Luxor",
        "Egiptólogo privado en cada sitio antiguo",
        "Navegación en dahabiya por el Nilo",
        "Cena en una mansión restaurada de El Cairo",
      ],
      bestTime: "Octubre – Abril",
      idealTrip: "7–10 noches",
    },
    jordan: {
      name: "Jordania",
      kicker: "La ciudad rosa",
      blurb: "Recorre el Siq hacia Petra, duerme bajo las estrellas de Wadi Rum y flota en el mar Muerto.",
      intro: "Jordania es compacta, segura y de una belleza asombrosa: un país que puedes cruzar en una semana pero que recordarás toda la vida. Alta Vida combina los iconos con los rincones tranquilos: un campamento beduino en Wadi Rum, una mesa de chef en Ammán y Petra de noche a la luz de las velas.",
      highlights: [
        { title: "Petra", text: "Entra por el Siq hasta el Tesoro y sube al Monasterio sobre el valle." },
        { title: "Wadi Rum", text: "Un campamento de lujo entre gigantes de arenisca — 4x4 de día, estrellas de noche." },
        { title: "El mar Muerto", text: "Flota en el punto más bajo de la Tierra y relájate en un resort privado." },
        { title: "Ammán y Jerash", text: "La ciudad blanca y una de las ciudades romanas mejor conservadas del mundo." },
      ],
      experiences: [
        "Petra de noche bajo mil velas",
        "Noche en un campamento burbuja en Wadi Rum",
        "4x4 por el desierto con guías beduinos",
        "Flotar y baño de barro en el mar Muerto",
      ],
      bestTime: "Marzo – Mayo y Septiembre – Noviembre",
      idealTrip: "4–6 noches",
    },
    dubai: {
      name: "Dubái",
      country: "Emiratos Árabes Unidos",
      kicker: "El futuro, en oro",
      blurb: "La ciudad más audaz del mundo — el Burj Khalifa, dunas doradas y el Golfo Arábigo.",
      intro: "Dubái es el contrapunto moderno del mundo antiguo: una ciudad que construye lo imposible y lo hace con estilo. Alta Vida te da las torres sin colas y los atardeceres en yate privado, pero también el viejo canal, los zocos de especias y un desierto que se vuelve dorado al anochecer.",
      highlights: [
        { title: "Burj Khalifa", text: "Acceso prioritario al edificio más alto del mundo y su mirador más alto." },
        { title: "Safari por el desierto", text: "Conducción por dunas, camellos y una cena privada bajo las estrellas del desierto arábigo." },
        { title: "El Golfo en yate", text: "Un chárter privado junto a la Palm, la Marina y el Burj Al Arab al atardecer." },
        { title: "Dubái antiguo y nuevo", text: "Las torres de viento y el zoco del oro de Al Fahidi, y luego la mejor gastronomía y diseño." },
      ],
      experiences: [
        "Atardecer en yate privado por el Golfo Arábigo",
        "Safari premium por el desierto con alta cocina",
        "Acceso 'At the Top Sky' del Burj Khalifa",
        "Excursión a Abu Dabi y la Gran Mezquita",
      ],
      bestTime: "Noviembre – Marzo",
      idealTrip: "3–5 noches",
    } as DestOverride,
  },
  pt: {
    egypt: {
      name: "Egito",
      kicker: "Terra dos faraós",
      blurb: "Sete mil anos de civilização, do planalto de Gizé a uma dahabiya privada a navegar pelo Nilo.",
      intro: "O Egito é onde a Alta Vida nasceu. Conhecemos os guardiões dos túmulos, os capitães do rio e os chefs da cidade velha, e abrimos essas portas para si. Contemple as Pirâmides ao amanhecer antes das multidões, navegue o Nilo com calma e percorra templos iluminados apenas por tochas.",
      highlights: [
        { title: "O planalto de Gizé", text: "Acesso privado e antecipado às Pirâmides e à Grande Esfinge com um egiptólogo." },
        { title: "O Nilo em dahabiya", text: "Um veleiro artesanal para uma dúzia de hóspedes — de Assuão a Luxor, como viajavam os faraós." },
        { title: "Luxor e o Vale dos Reis", text: "Karnak, Hatshepsut e túmulos reais com guia privado e acesso sem filas." },
        { title: "O Cairo antigo", text: "O Cairo islâmico, o bazar Khan el-Khalili e o Grande Museu Egípcio." },
      ],
      experiences: [
        "Balão de ar quente ao amanhecer sobre a margem oeste de Luxor",
        "Egiptólogo privado em cada sítio antigo",
        "Navegação em dahabiya pelo Nilo",
        "Jantar numa mansão restaurada do Cairo",
      ],
      bestTime: "Outubro – Abril",
      idealTrip: "7–10 noites",
    },
    jordan: {
      name: "Jordânia",
      kicker: "A cidade rosa",
      blurb: "Percorra o Siq até Petra, durma sob as estrelas de Wadi Rum e flutue no mar Morto.",
      intro: "A Jordânia é compacta, segura e de uma beleza impressionante: um país que se atravessa numa semana mas que se recorda para a vida. A Alta Vida combina os ícones com os recantos tranquilos: um acampamento beduíno em Wadi Rum, uma mesa de chef em Amã e Petra à noite à luz das velas.",
      highlights: [
        { title: "Petra", text: "Entre pelo Siq até ao Tesouro e suba ao Mosteiro acima do vale." },
        { title: "Wadi Rum", text: "Um acampamento de luxo entre gigantes de arenito — 4x4 de dia, estrelas à noite." },
        { title: "O mar Morto", text: "Flutue no ponto mais baixo da Terra e descanse num resort privado." },
        { title: "Amã e Jerash", text: "A cidade branca e uma das cidades romanas mais bem preservadas do mundo." },
      ],
      experiences: [
        "Petra à noite sob mil velas",
        "Noite num acampamento bolha em Wadi Rum",
        "4x4 pelo deserto com guias beduínos",
        "Flutuar e banho de lama no mar Morto",
      ],
      bestTime: "Março – Maio e Setembro – Novembro",
      idealTrip: "4–6 noites",
    },
    dubai: {
      name: "Dubai",
      kicker: "O futuro, em ouro",
      blurb: "A cidade mais ousada do mundo — o Burj Khalifa, dunas douradas e o Golfo Pérsico.",
      intro: "Dubai é o contraponto moderno do mundo antigo: uma cidade que constrói o impossível e o faz com estilo. A Alta Vida dá-lhe as torres sem filas e os pores do sol em iate privado, mas também o antigo canal, os souks de especiarias e um deserto que fica dourado ao anoitecer.",
      highlights: [
        { title: "Burj Khalifa", text: "Acesso prioritário ao edifício mais alto do mundo e ao seu miradouro mais alto." },
        { title: "Safari no deserto", text: "Condução nas dunas, camelos e um jantar privado sob as estrelas do deserto arábico." },
        { title: "O Golfo em iate", text: "Um charter privado junto à Palm, à Marina e ao Burj Al Arab ao pôr do sol." },
        { title: "Dubai antigo e novo", text: "As torres de vento e o souk do ouro de Al Fahidi, e depois a melhor gastronomia e design." },
      ],
      experiences: [
        "Pôr do sol em iate privado pelo Golfo Pérsico",
        "Safari premium no deserto com alta gastronomia",
        "Acesso 'At the Top Sky' do Burj Khalifa",
        "Excursão a Abu Dhabi e à Grande Mesquita",
      ],
      bestTime: "Novembro – Março",
      idealTrip: "3–5 noites",
    },
  },
  it: {
    egypt: {
      name: "Egitto",
      kicker: "Terra dei faraoni",
      blurb: "Settemila anni di civiltà, dall'altopiano di Giza a una dahabiya privata che scende il Nilo.",
      intro: "L'Egitto è dove è nata Alta Vida. Conosciamo i custodi delle tombe, i capitani del fiume e gli chef della città vecchia, e apriamo quelle porte per te. Ammira le Piramidi all'alba prima della folla, naviga il Nilo con calma e percorri templi illuminati solo dalle torce.",
      highlights: [
        { title: "L'altopiano di Giza", text: "Accesso privato e anticipato alle Piramidi e alla Grande Sfinge con un egittologo." },
        { title: "Il Nilo in dahabiya", text: "Una barca a vela artigianale per una dozzina di ospiti — da Assuan a Luxor, come viaggiavano i faraoni." },
        { title: "Luxor e la Valle dei Re", text: "Karnak, Hatshepsut e tombe reali con guida privata e accesso senza code." },
        { title: "Il Cairo antico", text: "Il Cairo islamico, il bazar di Khan el-Khalili e il Grande Museo Egizio." },
      ],
      experiences: [
        "Mongolfiera all'alba sulla riva ovest di Luxor",
        "Egittologo privato in ogni sito antico",
        "Navigazione in dahabiya sul Nilo",
        "Cena in una dimora restaurata del Cairo",
      ],
      bestTime: "Ottobre – Aprile",
      idealTrip: "7–10 notti",
    },
    jordan: {
      name: "Giordania",
      kicker: "La città rosa",
      blurb: "Percorri il Siq fino a Petra, dormi sotto le stelle del Wadi Rum e galleggia nel Mar Morto.",
      intro: "La Giordania è compatta, sicura e di una bellezza sorprendente: un paese che attraversi in una settimana ma che ricordi per tutta la vita. Alta Vida unisce le icone agli angoli tranquilli: un campo beduino nel Wadi Rum, un tavolo dello chef ad Amman e Petra di notte a lume di candela.",
      highlights: [
        { title: "Petra", text: "Entra dal Siq fino al Tesoro e sali al Monastero sopra la valle." },
        { title: "Wadi Rum", text: "Un campo di lusso tra giganti di arenaria — 4x4 di giorno, stelle di notte." },
        { title: "Il Mar Morto", text: "Galleggia nel punto più basso della Terra e rilassati in un resort privato." },
        { title: "Amman e Jerash", text: "La città bianca e una delle città romane meglio conservate al mondo." },
      ],
      experiences: [
        "Petra di notte sotto mille candele",
        "Notte in un campo bolla nel Wadi Rum",
        "4x4 nel deserto con guide beduine",
        "Galleggiare e fango termale nel Mar Morto",
      ],
      bestTime: "Marzo – Maggio e Settembre – Novembre",
      idealTrip: "4–6 notti",
    },
    dubai: {
      name: "Dubai",
      kicker: "Il futuro, in oro",
      blurb: "La città più audace del mondo — il Burj Khalifa, dune dorate e il Golfo Persico.",
      intro: "Dubai è il contrappunto moderno del mondo antico: una città che costruisce l'impossibile e lo fa con stile. Alta Vida ti offre le torri senza code e i tramonti in yacht privato, ma anche il vecchio canale, i souk delle spezie e un deserto che diventa dorato al tramonto.",
      highlights: [
        { title: "Burj Khalifa", text: "Accesso prioritario all'edificio più alto del mondo e alla sua terrazza panoramica più alta." },
        { title: "Safari nel deserto", text: "Guida sulle dune, cammelli e una cena privata sotto le stelle del deserto arabo." },
        { title: "Il Golfo in yacht", text: "Un charter privato oltre la Palm, la Marina e il Burj Al Arab al tramonto." },
        { title: "Dubai antica e nuova", text: "Le torri del vento e il souk dell'oro di Al Fahidi, poi la migliore cucina e design." },
      ],
      experiences: [
        "Tramonto in yacht privato sul Golfo Persico",
        "Safari premium nel deserto con alta cucina",
        "Accesso 'At the Top Sky' del Burj Khalifa",
        "Escursione ad Abu Dhabi e alla Grande Moschea",
      ],
      bestTime: "Novembre – Marzo",
      idealTrip: "3–5 notti",
    },
  },
  fr: {
    egypt: {
      name: "Égypte",
      kicker: "La terre des pharaons",
      blurb: "Sept mille ans de civilisation, du plateau de Gizeh à une dahabiya privée descendant le Nil.",
      intro: "L'Égypte est là où Alta Vida est née. Nous connaissons les gardiens des tombeaux, les capitaines du fleuve et les chefs de la vieille ville, et nous vous ouvrons ces portes. Contemplez les Pyramides à l'aube avant la foule, naviguez le Nil sans hâte et parcourez des temples éclairés à la seule lueur des torches.",
      highlights: [
        { title: "Le plateau de Gizeh", text: "Accès privé et matinal aux Pyramides et au Grand Sphinx avec un égyptologue." },
        { title: "Le Nil en dahabiya", text: "Un voilier artisanal pour une douzaine d'hôtes — d'Assouan à Louxor, comme voyageaient les pharaons." },
        { title: "Louxor et la Vallée des Rois", text: "Karnak, Hatchepsout et tombeaux royaux avec guide privé et accès coupe-file." },
        { title: "Le vieux Caire", text: "Le Caire islamique, le bazar de Khan el-Khalili et le Grand Musée égyptien." },
      ],
      experiences: [
        "Montgolfière à l'aube au-dessus de la rive ouest de Louxor",
        "Égyptologue privé sur chaque site antique",
        "Navigation en dahabiya sur le Nil",
        "Dîner dans une demeure restaurée du Caire",
      ],
      bestTime: "Octobre – Avril",
      idealTrip: "7–10 nuits",
    },
    jordan: {
      name: "Jordanie",
      kicker: "La cité rose",
      blurb: "Traversez le Siq jusqu'à Pétra, dormez sous les étoiles du Wadi Rum et flottez sur la mer Morte.",
      intro: "La Jordanie est compacte, sûre et d'une beauté saisissante : un pays que l'on traverse en une semaine mais que l'on retient toute une vie. Alta Vida marie les icônes aux coins tranquilles : un camp bédouin au cœur du Wadi Rum, une table de chef à Amman et Pétra de nuit à la lueur des bougies.",
      highlights: [
        { title: "Pétra", text: "Entrez par le Siq jusqu'au Trésor, puis montez au Monastère au-dessus de la vallée." },
        { title: "Wadi Rum", text: "Un camp de luxe parmi les géants de grès — 4x4 le jour, étoiles la nuit." },
        { title: "La mer Morte", text: "Flottez au point le plus bas de la Terre et détendez-vous dans un resort privé." },
        { title: "Amman et Jerash", text: "La ville blanche et l'une des cités romaines les mieux conservées au monde." },
      ],
      experiences: [
        "Pétra by Night sous un millier de bougies",
        "Nuit dans un camp bulle du Wadi Rum",
        "4x4 dans le désert avec des guides bédouins",
        "Flottaison et bain de boue sur la mer Morte",
      ],
      bestTime: "Mars – Mai et Septembre – Novembre",
      idealTrip: "4–6 nuits",
    },
    dubai: {
      name: "Dubaï",
      kicker: "Le futur, en or",
      blurb: "La ville la plus audacieuse du monde — le Burj Khalifa, des dunes dorées et le golfe Persique.",
      intro: "Dubaï est le contrepoint moderne du monde antique : une ville qui bâtit l'impossible et le fait avec style. Alta Vida vous offre les tours coupe-file et les couchers de soleil en yacht privé, mais aussi la vieille crique, les souks aux épices et un désert qui devient doré au crépuscule.",
      highlights: [
        { title: "Burj Khalifa", text: "Accès prioritaire à la plus haute tour du monde et à son plus haut belvédère." },
        { title: "Safari dans le désert", text: "Conduite sur les dunes, chameaux et dîner privé sous les étoiles du désert arabique." },
        { title: "Le Golfe en yacht", text: "Une croisière privée devant la Palm, la Marina et le Burj Al Arab au coucher du soleil." },
        { title: "Dubaï d'hier et d'aujourd'hui", text: "Les tours à vent et le souk de l'or d'Al Fahidi, puis la meilleure gastronomie et le design." },
      ],
      experiences: [
        "Coucher de soleil en yacht privé sur le golfe Persique",
        "Safari premium dans le désert avec gastronomie",
        "Accès « At the Top Sky » du Burj Khalifa",
        "Excursion à Abou Dabi et à la Grande Mosquée",
      ],
      bestTime: "Novembre – Mars",
      idealTrip: "3–5 nuits",
    },
  },
};

/* Tour tag translations (small, reused set). */
const tagI18n: Partial<Record<Locale, Record<string, string>>> = {
  es: { "Best Seller": "Más vendido", "Nile Cruise": "Crucero por el Nilo", Express: "Exprés", Classic: "Clásico", Dahabiya: "Dahabiya", "Red Sea": "Mar Rojo", "Classic & Red Sea": "Clásico y Mar Rojo", "Grand Tour": "Gran Tour", "City Break": "Escapada urbana", "Dubai Stars": "Dubái Estrellas", "Cairo & Sinai": "El Cairo y Sinaí", "Complete Jordan": "Jordania completa", Legends: "Leyendas", "Desert & Dead Sea": "Desierto y Mar Muerto", "Jordan & Aqaba": "Jordania y Áqaba", Extension: "Extensión" },
  pt: { "Best Seller": "Mais vendido", "Nile Cruise": "Cruzeiro no Nilo", Express: "Expresso", Classic: "Clássico", Dahabiya: "Dahabiya", "Red Sea": "Mar Vermelho", "Classic & Red Sea": "Clássico e Mar Vermelho", "Grand Tour": "Grande Tour", "City Break": "Escapada urbana", "Dubai Stars": "Dubai Estrelas", "Cairo & Sinai": "Cairo e Sinai", "Complete Jordan": "Jordânia completa", Legends: "Lendas", "Desert & Dead Sea": "Deserto e Mar Morto", "Jordan & Aqaba": "Jordânia e Aqaba", Extension: "Extensão" },
  it: { "Best Seller": "Più venduto", "Nile Cruise": "Crociera sul Nilo", Express: "Express", Classic: "Classico", Dahabiya: "Dahabiya", "Red Sea": "Mar Rosso", "Classic & Red Sea": "Classico e Mar Rosso", "Grand Tour": "Grand Tour", "City Break": "City break", "Dubai Stars": "Dubai Stars", "Cairo & Sinai": "Il Cairo e Sinai", "Complete Jordan": "Giordania completa", Legends: "Leggende", "Desert & Dead Sea": "Deserto e Mar Morto", "Jordan & Aqaba": "Giordania e Aqaba", Extension: "Estensione" },
  fr: { "Best Seller": "Meilleure vente", "Nile Cruise": "Croisière sur le Nil", Express: "Express", Classic: "Classique", Dahabiya: "Dahabiya", "Red Sea": "Mer Rouge", "Classic & Red Sea": "Classique et Mer Rouge", "Grand Tour": "Grand Tour", "City Break": "Escapade", "Dubai Stars": "Dubaï Stars", "Cairo & Sinai": "Le Caire et Sinaï", "Complete Jordan": "Jordanie complète", Legends: "Légendes", "Desert & Dead Sea": "Désert et Mer Morte", "Jordan & Aqaba": "Jordanie et Aqaba", Extension: "Extension" },
};

export function localizeDestination(d: Destination, locale: Locale): Destination {
  const o = destI18n[locale]?.[d.slug];
  return o ? { ...d, ...o } : d;
}

export function getDestinationsL(locale: Locale): Destination[] {
  return enDestinations.map((d) => localizeDestination(d, locale));
}

export function getDestinationL(slug: string, locale: Locale): Destination | undefined {
  const d = enDestinations.find((x) => x.slug === slug);
  return d ? localizeDestination(d, locale) : undefined;
}

/* Day-label words: "Day 3" / "Days 6–7" → localized. English is unchanged. */
const dayWords: Partial<Record<Locale, { one: string; many: string }>> = {
  es: { one: "Día", many: "Días" },
  pt: { one: "Dia", many: "Dias" },
  it: { one: "Giorno", many: "Giorni" },
  fr: { one: "Jour", many: "Jours" },
};

function localizeDayLabel(day: string, locale: Locale): string {
  const w = dayWords[locale];
  if (!w) return day;
  return day
    .replace(/^Days\b/, w.many)
    .replace(/^Day\b/, w.one);
}

export function localizeTour(t: Tour, locale: Locale): Tour {
  const tag = tagI18n[locale]?.[t.tag] || t.tag;
  const ov = tourI18n[locale]?.[t.slug];

  const itinerary = t.itinerary.map((d, i) => ({
    day: localizeDayLabel(d.day, locale),
    title: ov?.itinerary[i]?.title || d.title,
    text: ov?.itinerary[i]?.text || d.text,
  }));

  const includes =
    ov?.includes && ov.includes.length === t.includes.length ? ov.includes : t.includes;

  return {
    ...t,
    tag,
    title: ov?.title || t.title,
    summary: ov?.summary || t.summary,
    includes,
    itinerary,
  };
}

export function getToursL(locale: Locale): Tour[] {
  return enTours.map((t) => localizeTour(t, locale));
}

export function getTourL(slug: string, locale: Locale): Tour | undefined {
  const t = enTours.find((x) => x.slug === slug);
  return t ? localizeTour(t, locale) : undefined;
}
