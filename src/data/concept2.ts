export type ConceptProduct = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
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

export type ConceptMainCategory = {
  name: string;
  href: string;
  description: string;
  subcategories: string[];
};

export const conceptMainCategories: ConceptMainCategory[] = [
  {
    name: "AKCIJE",
    href: "/concept-2/proizvodi?category=AKCIJE",
    description: "Odabrani proizvodi sa boljom cenom za redovnu suplement rutinu.",
    subcategories: ["Vitamini i minerali", "Imunitet", "Probiotici", "Kosa, koža i nokti", "Magnezijum-antistres i grčevi"],
  },
  {
    name: "ZDRAVLJE",
    href: "/concept-2/proizvodi?category=ZDRAVLJE",
    description: "Najšira selekcija dodataka ishrani i proizvoda za svakodnevnu podršku organizmu.",
    subcategories: [
      "Alergija",
      "Dijabetes",
      "Ginekološka populacija",
      "Imunitet",
      "Jetra",
      "Kašalj i prehlada",
      "Kosa, koža i nokti",
      "Kosti, mišići i zglobovi",
      "Magnezijum-antistres i grčevi",
      "Malokrvnost (anemija) i preparati gvožđa",
      "Mršavljenje i anticelulit program",
      "Nervni sistem (bol, pamćenje i stres)",
      "Probiotici",
      "Problemi sa varenjem",
      "Prostata i potencija",
      "Srce i cirkulacija",
      "Urinarni trakt",
      "Vene i hemoroidi",
      "Zdravlje očiju",
      "Vitamini i minerali",
    ],
  },
  {
    name: "APOTEKA",
    href: "/concept-2/proizvodi?category=APOTEKA",
    description: "Kućna apoteka, prva pomoć i preparati za sezonske potrebe.",
    subcategories: ["Bol i temperatura", "Grlo i nos", "Prva pomoć", "Higijena", "Oralna nega", "Koža i iritacije"],
  },
  {
    name: "MAME I BEBE",
    href: "/concept-2/proizvodi?category=MAME%20I%20BEBE",
    description: "Nežna i praktična selekcija za trudnoću, bebe i svakodnevnu porodičnu rutinu.",
    subcategories: ["Bebi kozmetika", "Dojenje", "Hrana za bebe", "Trudnoća", "Vlažne maramice"],
  },
  {
    name: "MEDICINSKA OPREMA I APARATI",
    href: "/concept-2/proizvodi?category=MEDICINSKA%20OPREMA%20I%20APARATI",
    description: "Osnovni aparati i potrošni materijal za pouzdanu kućnu kontrolu zdravlja.",
    subcategories: [
      "Aparati za merenje krvnog pritiska",
      "Difuzeri",
      "Dozatori i sekači lekova",
      "Flasteri i zavoji",
      "Inhalatori za odrasle, decu i bebe",
      "Podmetači, pelene i ulošci za odrasle",
      "Testovi i dodaci",
      "Toplomeri",
    ],
  },
  {
    name: "KRATKI ROKOVI",
    href: "/concept-2/proizvodi?category=KRATKI%20ROKOVI",
    description: "Proizvodi pred istek roka sa jasnom napomenom i boljom cenom.",
    subcategories: ["Suplementi", "Dermokozmetika", "Kućna apoteka", "Mame i bebe"],
  },
  {
    name: "KALBIOTIK SB",
    href: "/concept-2/proizvodi?category=KALBIOTIK%20SB",
    description: "Fokus selekcija probiotskih proizvoda za probavu i putovanja.",
    subcategories: ["Probiotici", "Problemi sa varenjem", "Putna apoteka", "Imunitet"],
  },
];

export const conceptProducts: ConceptProduct[] = [
  {
    id: "c2-1",
    slug: "super-collagen-c",
    name: "Super Collagen C",
    brand: "Natural Wealth",
    category: "ZDRAVLJE",
    subcategory: "Kosa, koža i nokti",
    short: "Beauty suplement za svakodnevnu rutinu",
    price: 1740,
    size: "60 tableta",
    image: "/images/kolagen.webp",
    tone: "Beauty",
    featured: true,
    description: "Dodatak ishrani za korisnike koji žele jednostavnu beauty rutinu uz pažljivo odabrane suplemente.",
    usage: "Koristiti prema uputstvu na pakovanju.",
    notes: "Dodatak ishrani nije lek. Pre upotrebe proveriti sastav i preporučenu dnevnu dozu.",
  },
  {
    id: "c2-2",
    slug: "vitamin-d3-2000",
    name: "Vitamin D3 2000 IU",
    brand: "Natural Wealth",
    category: "ZDRAVLJE",
    subcategory: "Vitamini i minerali",
    short: "Jednostavna dnevna suplementacija",
    price: 990,
    size: "60 kapsula",
    image: "/images/vitamin-d3.jpg",
    tone: "Dnevna rutina",
    featured: true,
    description: "Vitamin D3 u kapsulama za korisnike koji prate svoju svakodnevnu suplement rutinu.",
    usage: "Koristiti prema uputstvu proizvođača ili preporuci stručnog lica.",
    notes: "Dodatak ishrani nije zamena za raznovrsnu ishranu. Pre upotrebe proveriti preporučenu dozu.",
  },
  {
    id: "c2-3",
    slug: "omega-3-softgel",
    name: "Omega 3 softgel kapsule",
    brand: "NordWell",
    category: "ZDRAVLJE",
    subcategory: "Srce i cirkulacija",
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
    category: "AKCIJE",
    subcategory: "Imunitet",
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
    category: "ZDRAVLJE",
    subcategory: "Magnezijum-antistres i grčevi",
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
    slug: "probiotik-kapsule",
    name: "Probiotik 10 kapsula",
    brand: "BioBalance",
    category: "KALBIOTIK SB",
    subcategory: "Probiotici",
    short: "Probiotske kulture za probavu i putovanja",
    price: 1150,
    size: "10 kapsula",
    image: "/images/vitamin-d3.jpg",
    tone: "Probiotici",
    featured: true,
    description: "Probiotske kulture za periode promenjene ishrane, putovanja i svakodnevnu podršku probavi.",
    usage: "Koristiti prema uputstvu na pakovanju.",
    notes: "Ne prekoračivati preporučenu dnevnu dozu. Ako koristite terapiju, posavetujte se sa stručnim licem.",
  },
  {
    id: "c2-7",
    slug: "bebi-krema-pantenol",
    name: "Bebi krema sa pantenolom",
    brand: "BabySoft",
    category: "MAME I BEBE",
    subcategory: "Bebi kozmetika",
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
    id: "c2-8",
    slug: "digitalni-toplomer",
    name: "Digitalni toplomer",
    brand: "MediLine",
    category: "MEDICINSKA OPREMA I APARATI",
    subcategory: "Toplomeri",
    short: "Osnovni uređaj za kućnu upotrebu",
    price: 990,
    size: "1 kom",
    image: "/images/termalna-voda.jpg",
    tone: "Kućna rutina",
    description: "Jednostavan digitalni toplomer za osnovnu kućnu proveru temperature.",
    usage: "Koristiti prema priloženom uputstvu proizvođača.",
    notes: "Uređaj održavati čistim i skladištiti prema preporuci proizvođača.",
  },
  {
    id: "c2-9",
    slug: "spf-50-fluid",
    name: "SPF 50 lagani fluid",
    brand: "DermaCare",
    category: "KRATKI ROKOVI",
    subcategory: "Dermokozmetika",
    short: "Visoka zaštita, lagana tekstura",
    price: 1290,
    size: "40 ml",
    image: "/images/spf50.jpg",
    tone: "Kratak rok",
    description: "Fluid za lice sa visokim zaštitnim faktorom i nežnom teksturom pogodnom za svakodnevnu rutinu.",
    usage: "Naneti pre izlaganja suncu i obnavljati tokom dana, posebno nakon znojenja ili brisanja peškirom.",
    notes: "Proizvod je u sekciji kratkih rokova. Pre kupovine proveriti rok i uslove korišćenja.",
  },
  {
    id: "c2-10",
    slug: "termalna-voda",
    name: "Termalna voda za lice",
    brand: "AquaDerm",
    category: "APOTEKA",
    subcategory: "Koža i iritacije",
    short: "Osveženje za osetljivu kožu",
    price: 990,
    size: "150 ml",
    image: "/images/termalna-voda.jpg",
    tone: "Kućna apoteka",
    description: "Nežna termalna voda za osveženje i dopunu rutine nege kože tokom dana.",
    usage: "Naprskati na kožu po potrebi. Ostaviti kratko da deluje, zatim nežno utapkati.",
    notes: "Samo za spoljašnju upotrebu. Čuvati prema preporuci proizvođača.",
  },
];

export const conceptCollections: ConceptCollection[] = [
  {
    title: "ZDRAVLJE",
    label: "Vitamini, minerali i ciljana suplementacija",
    href: "/concept-2/proizvodi?category=ZDRAVLJE",
    image: "/images/kolagen.webp",
  },
  {
    title: "AKCIJE",
    label: "Odabrani suplementi po boljoj ceni",
    href: "/concept-2/proizvodi?category=AKCIJE",
    image: "/images/omega-3.jpg",
  },
  {
    title: "MAME I BEBE",
    label: "Bebi kozmetika, dojenje i trudnoća",
    href: "/concept-2/proizvodi?category=MAME%20I%20BEBE",
    image: "/images/hero-pharmacy.jpg",
    align: "center",
  },
  {
    title: "MEDICINSKA OPREMA I APARATI",
    label: "Toplomeri, inhalatori, aparati i testovi",
    href: "/concept-2/proizvodi?category=MEDICINSKA%20OPREMA%20I%20APARATI",
    image: "/images/vitamin-c-cink.jpg",
  },
  {
    title: "KALBIOTIK SB",
    label: "Fokus na probiotsku podršku",
    href: "/concept-2/proizvodi?category=KALBIOTIK%20SB",
    image: "/images/vitamin-d3.jpg",
  },
];

export const conceptArticles: ConceptArticle[] = [
  {
    category: "Suplementacija",
    title: "Kako složiti dnevnu suplement rutinu bez previše proizvoda",
    excerpt: "Kratak vodič kroz cilj, dozu i navike, uz savet farmaceuta kada je potreban.",
    image: "/images/kolagen.webp",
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
  "AKCIJE",
  "ZDRAVLJE",
  "APOTEKA",
  "MAME I BEBE",
  "MEDICINSKA OPREMA I APARATI",
  "KRATKI ROKOVI",
  "KALBIOTIK SB",
];

export function getConceptProduct(slug: string) {
  return conceptProducts.find((product) => product.slug === slug);
}
