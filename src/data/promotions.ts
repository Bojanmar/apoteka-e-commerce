import type { Promotion } from "@/types";

export const promotions: Promotion[] = [
  {
    id: "promo-1",
    eyebrow: "Sezonska nega",
    title: "Pametna rutina za zaštitu kože",
    description: "SPF, hidratacija i umirujuća nega u uredno složenoj letnjoj selekciji.",
    cta: "Pogledaj preporuke",
    href: "/proizvodi?category=dermokozmetika",
    tone: "from-amber-50 via-white to-teal-50",
  },
  {
    id: "promo-2",
    eyebrow: "Porodična kupovina",
    title: "Sve za bebu i kućnu apoteku",
    description: "Nežna nega, toplomeri, higijena i osnovni proizvodi na jednom mestu.",
    cta: "Istraži program",
    href: "/proizvodi?category=bebi-program",
    tone: "from-teal-50 via-white to-sky-50",
  },
];
