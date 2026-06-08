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
      intro="Podaci kupca koriste se iskljucivo za obradu porudzbine, komunikaciju i ispunjenje zakonskih obaveza."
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
            "Podaci se koriste za potvrdu, pripremu, dostavu i administrativnu obradu porudzbine.",
            "Email adresa se koristi za slanje potvrde porudzbine i eventualnu komunikaciju u vezi sa porudzbinom.",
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
          title: "Podaci kartice i treca lica",
          paragraphs: [
            "Podaci platne kartice unose se na zasticenoj stranici pruzaoca platnih usluga i nisu dostupni niti se cuvaju u sistemu trgovca.",
            "Podaci kupca mogu biti prosledjeni samo partnerima potrebnim za placanje, obradu i dostavu porudzbine, kao i nadleznim organima kada postoji zakonska obaveza.",
          ],
        },
      ]}
    />
  );
}
