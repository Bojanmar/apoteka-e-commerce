export type ConceptProduct = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  short: string;
  price: number;
  size: string;
  image: string;
  tone: string;
  featured?: boolean;
  description: string;
  usage: string;
  notes: string;
};

export type ConceptCollection = {
  title: string;
  label: string;
  href: string;
  image: string;
  align?: "top" | "center" | "bottom";
};

export type ConceptArticle = {
  category: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
};

export const conceptProducts: ConceptProduct[] = [
  {
    id: "c2-1",
    slug: "hyaluron-filler-spf30",
    name: "Hyaluron-Filler dnevna krema SPF30",
    brand: "Eucerin",
    category: "Premium nega kože",
    short: "Dnevna nega sa SPF zaštitom",
    price: 1890,
    size: "50 ml",
    image: "/images/hyaluron-spf30.jpg",
    tone: "Nega kože",
    featured: true,
    description: "Lagana dnevna krema za negu kože lica sa zaštitnim faktorom. Namenjena svakodnevnoj rutini i pažljivoj zaštiti tokom dana.",
    usage: "Naneti ujutru na čistu kožu lica. Za boravak na suncu obnavljati zaštitu prema preporuci na pakovanju.",
    notes: "Samo za spoljašnju upotrebu. Informacije na sajtu nisu zamena za savet lekara ili farmaceuta.",
  },
  {
    id: "c2-2",
    slug: "spf-50-fluid",
    name: "SPF 50 lagani fluid",
    brand: "DermaCare",
    category: "Dermokozmetika",
    short: "Visoka zaštita, lagana tekstura",
    price: 1890,
    size: "40 ml",
    image: "/images/spf50.jpg",
    tone: "Zaštita",
    featured: true,
    description: "Fluid za lice sa visokim zaštitnim faktorom i nežnom teksturom pogodnom za svakodnevnu rutinu.",
    usage: "Naneti pre izlaganja suncu i obnavljati tokom dana, posebno nakon znojenja ili brisanja peškirom.",
    notes: "Prekomerno izlaganje suncu predstavlja rizik po zdravlje kože. Izbegavati kontakt sa očima.",
  },
  {
    id: "c2-3",
    slug: "omega-3-softgel",
    name: "Omega 3 softgel kapsule",
    brand: "NordWell",
    category: "Vitamini i suplementi",
    short: "Dodatak ishrani za dnevnu rutinu",
    price: 1390,
    size: "60 kapsula",
    image: "/images/omega-3.jpg",
    tone: "Suplementi",
    featured: true,
    description: "Riblje ulje u praktičnim softgel kapsulama za osobe koje žele jednostavnu suplement rutinu.",
    usage: "Koristiti prema uputstvu proizvođača navedenom na pakovanju.",
    notes: "Dodatak ishrani nije zamena za raznovrsnu ishranu. Osobe na terapiji treba da se posavetuju sa stručnim licem.",
  },
  {
    id: "c2-4",
    slug: "vitamin-c-cink-30",
    name: "Vitamin C + Cink 30 tableta",
    brand: "Apotekar Select",
    category: "Vitamini i suplementi",
    short: "Minimalna dnevna podrška",
    price: 749,
    size: "30 tableta",
    image: "/images/vitamin-c-cink.jpg",
    tone: "Imunitet",
    description: "Dodatak ishrani sa vitaminom C i cinkom za svakodnevnu nutritivnu podršku.",
    usage: "Koristiti prema uputstvu proizvođača ili savetu farmaceuta.",
    notes: "Ne prekoračivati preporučenu dnevnu dozu. Čuvati van domašaja dece.",
  },
  {
    id: "c2-5",
    slug: "magnezijum-direkt",
    name: "Magnezijum direkt kesice",
    brand: "ActiveLab",
    category: "Vitamini i suplementi",
    short: "Za aktivan dan i rutinu posle treninga",
    price: 820,
    size: "20 kesica",
    image: "/images/magnezijum.webp",
    tone: "Minerali",
    description: "Praktične kesice magnezijuma namenjene jednostavnom korišćenju tokom dana.",
    usage: "Kesicu rastvoriti ili koristiti prema uputstvu na pakovanju.",
    notes: "Ako ste trudni, dojite ili koristite terapiju, pitajte farmaceuta za savet.",
  },
  {
    id: "c2-6",
    slug: "super-collagen-c",
    name: "Super Collagen C",
    brand: "Natural Wealth",
    category: "Premium nega kože",
    short: "Beauty suplement u čistoj rutini",
    price: 1740,
    size: "60 tableta",
    image: "/images/kolagen.webp",
    tone: "Beauty",
    description: "Dodatak ishrani za korisnike koji žele jednostavnu beauty rutinu uz pažljivo odabrane suplemente.",
    usage: "Koristiti prema uputstvu na pakovanju.",
    notes: "Dodatak ishrani nije lek. Pre upotrebe proveriti sastav i preporučenu dnevnu dozu.",
  },
  {
    id: "c2-7",
    slug: "termalna-voda",
    name: "Termalna voda za lice",
    brand: "AquaDerm",
    category: "Dermokozmetika",
    short: "Osveženje za osetljivu kožu",
    price: 990,
    size: "150 ml",
    image: "/images/termalna-voda.jpg",
    tone: "Osetljiva koža",
    description: "Nežna termalna voda za osveženje i dopunu rutine nege kože tokom dana.",
    usage: "Naprskati na kožu po potrebi. Ostaviti kratko da deluje, zatim nežno utapkati.",
    notes: "Samo za spoljašnju upotrebu. Čuvati prema preporuci proizvođača.",
  },
  {
    id: "c2-8",
    slug: "vitamin-d3-2000",
    name: "Vitamin D3 2000 IU",
    brand: "Natural Wealth",
    category: "Vitamini i suplementi",
    short: "Jednostavna dnevna suplementacija",
    price: 990,
    size: "60 kapsula",
    image: "/images/vitamin-d3.jpg",
    tone: "Dnevna rutina",
    description: "Vitamin D3 u kapsulama za korisnike koji prate svoju svakodnevnu suplement rutinu.",
    usage: "Koristiti prema uputstvu proizvođača ili preporuci stručnog lica.",
    notes: "Dodatak ishrani nije zamena za raznovrsnu ishranu. Pre upotrebe proveriti preporučenu dozu.",
  },
  {
    id: "c2-9",
    slug: "bebi-krema-pantenol",
    name: "Bebi krema sa pantenolom",
    brand: "BabySoft",
    category: "Bebi nega",
    short: "Nežna nega za svakodnevnu porodičnu rutinu",
    price: 620,
    size: "75 ml",
    image: "/images/hyaluron-spf30.jpg",
    tone: "Porodica",
    description: "Blaga krema za negu osetljive kože u svakodnevnoj rutini bebe i porodice.",
    usage: "Naneti tanak sloj na čistu i suvu kožu prema potrebi.",
    notes: "Samo za spoljašnju upotrebu. Prekinuti upotrebu u slučaju iritacije i posavetovati se sa stručnim licem.",
  },
  {
    id: "c2-10",
    slug: "digitalni-toplomer",
    name: "Digitalni toplomer",
    brand: "MediLine",
    category: "Kućna apoteka",
    short: "Osnovni uređaj za kućnu upotrebu",
    price: 990,
    size: "1 kom",
    image: "/images/termalna-voda.jpg",
    tone: "Kućna rutina",
    description: "Jednostavan digitalni toplomer za osnovnu kućnu proveru temperature.",
    usage: "Koristiti prema priloženom uputstvu proizvođača.",
    notes: "Uređaj održavati čistim i skladištiti prema preporuci proizvođača.",
  },
];

export const conceptCollections: ConceptCollection[] = [
  {
    title: "Dermokozmetika",
    label: "Rutine za osetljivu i svakodnevnu negu kože",
    href: "/concept-2/proizvodi?category=Dermokozmetika",
    image: "/images/hyaluron-spf30.jpg",
  },
  {
    title: "Vitamini i suplementi",
    label: "Tiha podrška za dnevni ritam",
    href: "/concept-2/proizvodi?category=Vitamini%20i%20suplementi",
    image: "/images/omega-3.jpg",
  },
  {
    title: "Bebi nega",
    label: "Nežna selekcija za porodičnu rutinu",
    href: "/concept-2/proizvodi?category=Bebi%20nega",
    image: "/images/hero-pharmacy.jpg",
    align: "center",
  },
  {
    title: "Kućna apoteka",
    label: "Osnovni proizvodi, jasnije odabrani",
    href: "/concept-2/proizvodi?category=Ku%C4%87na%20apoteka",
    image: "/images/vitamin-c-cink.jpg",
  },
  {
    title: "Premium nega kože",
    label: "Uređena kozmetička rutina",
    href: "/concept-2/proizvodi?category=Premium%20nega%20ko%C5%BEe",
    image: "/images/spf50.jpg",
  },
];

export const conceptArticles: ConceptArticle[] = [
  {
    category: "Nega kože",
    title: "Kako složiti jutarnju rutinu bez previše koraka",
    excerpt: "Kratak vodič kroz čišćenje, hidrataciju i zaštitu, bez obećanja koja zvuče kao terapija.",
    image: "/images/hero-pharmacy.jpg",
    readTime: "4 min",
  },
  {
    category: "Suplementi",
    title: "Šta proveriti pre izbora dodatka ishrani",
    excerpt: "Doza, sastav, navike i savet farmaceuta: četiri tačke za mirniji izbor.",
    image: "/images/vitamin-d3.jpg",
    readTime: "5 min",
  },
  {
    category: "Wellness",
    title: "Minimalna kućna apoteka za uredan svakodnevni ritam",
    excerpt: "Osnovni proizvodi koje je korisno držati pri ruci, uz odgovorno korišćenje.",
    image: "/images/termalna-voda.jpg",
    readTime: "3 min",
  },
];

export const conceptCategories = [
  "Sve",
  "Dermokozmetika",
  "Vitamini i suplementi",
  "Premium nega kože",
  "Kućna apoteka",
  "Bebi nega",
];

export function getConceptProduct(slug: string) {
  return conceptProducts.find((product) => product.slug === slug);
}
