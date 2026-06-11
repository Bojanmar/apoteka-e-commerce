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
          title: "Podaci kartice i treca lica",
          paragraphs: [
            "Podaci platne kartice unose se na zaštićenoj stranici pružaoca platnih usluga i nisu dostupni niti se čuvaju u sistemu trgovca.",
            "Podaci kupca mogu biti prosleđeni samo partnerima potrebnim za plaćanje, obradu i dostavu porudžbine, kao i nadležnim organima kada postoji zakonska obaveza.",
          ],
        },
      ]}
    />
  );
}
