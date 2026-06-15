import { LegalPage } from "@/components/legal-page";

export const metadata = {
  title: "Politika privatnosti | Kalitea plus",
  description: "Informacije o obradi podataka kupaca online apoteke Kalitea plus.",
  alternates: {
    canonical: "/politika-privatnosti",
  },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privatnost"
      title="Politika privatnosti"
      intro="Podaci kupca koriste se isključivo za obradu porudžbine, komunikaciju i ispunjenje zakonskih obaveza."
      sections={[
        {
          title: "Podaci koje prikupljamo",
          paragraphs: [
            "Prilikom porucivanja prikupljaju se ime i prezime, telefon, email adresa, adresa dostave, grad i opciona napomena.",
            "Tehnicki podaci mogu se obradjivati radi sigurnosti sajta, odrzavanja sistema i sprecavanja zloupotreba.",
          ],
        },
        {
          title: "Svrha obrade",
          paragraphs: [
            "Podaci se koriste za potvrdu, pripremu, dostavu i administrativnu obradu porudžbine.",
            "Email adresa se koristi za slanje potvrde porudžbine i eventualnu komunikaciju u vezi sa porudžbinom.",
          ],
        },
        {
          title: "Cuvanje i pristup",
          paragraphs: [
            "Pristup podacima imaju ovlascena lica apoteke i tehnicki sistemi potrebni za rad webshopa.",
            "Podaci se ne koriste za neodobren marketing bez posebne saglasnosti kupca.",
          ],
        },
        {
          title: "Pravni osnov i rok čuvanja",
          paragraphs: [
            "Podaci potrebni za obradu porudžbine obrađuju se radi izvršenja ugovora, ispunjavanja zakonskih obaveza trgovca i zaštite legitimnih interesa u vezi sa sigurnošću i rešavanjem zahteva kupaca.",
            "Podaci se čuvaju samo koliko je potrebno za navedene svrhe i u rokovima propisanim računovodstvenim, poreskim i drugim važećim propisima.",
          ],
        },
        {
          title: "Podaci kartice i treca lica",
          paragraphs: [
            "Podaci platne kartice unose se na zaštićenoj stranici pružaoca platnih usluga i nisu dostupni niti se čuvaju u sistemu trgovca.",
            "Podaci kupca mogu biti prosleđeni samo partnerima potrebnim za plaćanje, obradu i dostavu porudžbine, kao i nadležnim organima kada postoji zakonska obaveza.",
          ],
        },
        {
          title: "Prava lica na koje se podaci odnose",
          paragraphs: [
            "Kupac može zatražiti pristup, ispravku, brisanje ili ograničenje obrade podataka, kao i uložiti prigovor kada su za to ispunjeni zakonski uslovi.",
            "Zahtev se može poslati na kontakt email trgovca. Kupac takođe ima pravo da se obrati Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti.",
          ],
        },
      ]}
    />
  );
}
