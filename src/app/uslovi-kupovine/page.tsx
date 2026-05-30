import { LegalPage } from "@/components/legal-page";

export const metadata = {
  title: "Uslovi kupovine | Kalitea plus",
  description: "Osnovni uslovi online kupovine u apoteci Kalitea plus.",
  alternates: {
    canonical: "/uslovi-kupovine",
  },
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Kupovina"
      title="Uslovi kupovine"
      intro="Ova stranica opisuje osnovna pravila porucivanja putem online apoteke Kalitea plus."
      sections={[
        {
          title: "Porucivanje",
          paragraphs: [
            "Kupac porudzbinu kreira izborom proizvoda, unosom kontakt podataka i potvrdom checkout forme.",
            "Nakon uspesne porudzbine kupac dobija email potvrdu, a apoteka dobija podatke potrebne za obradu porudzbine.",
          ],
        },
        {
          title: "Cene i dostupnost",
          paragraphs: [
            "Phabis sistem je izvor istine za osnovne podatke, redovnu cenu i lager proizvoda.",
            "Webshop akcijske cene, opisi, slike i vidljivost proizvoda uredjuju se kroz admin panel.",
          ],
        },
        {
          title: "Potvrda porudzbine",
          paragraphs: [
            "Porudzbina se smatra primljenom kada je evidentirana u sistemu i kada kupac dobije potvrdu na email adresu.",
            "Apoteka moze kontaktirati kupca radi provere dostupnosti, adrese ili drugih detalja porudzbine.",
          ],
        },
      ]}
    />
  );
}
