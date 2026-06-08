import { LegalPage } from "@/components/legal-page";
import { getMerchantInfo } from "@/lib/merchant-info";

export const metadata = {
  title: "Obrazac za odustanak od kupovine | Kalitea plus",
  description: "Podaci potrebni za podnosenje izjave o odustanku od online kupovine.",
  alternates: { canonical: "/obrazac-za-odustanak" },
};

export default function WithdrawalFormPage() {
  const merchant = getMerchantInfo();

  return (
    <LegalPage
      eyebrow="Kupovina"
      title="Obrazac za odustanak"
      intro={`Izjavu sa podacima ispod posaljite na ${merchant.email}. Trgovac ce potvrditi prijem i obavestiti vas o daljem postupku.`}
      sections={[
        {
          title: "Podaci kupca",
          paragraphs: [
            "Ime i prezime kupca:",
            "Adresa kupca:",
            "Telefon i email:",
          ],
        },
        {
          title: "Podaci o porudzbini",
          paragraphs: [
            "Broj porudzbine:",
            "Datum porucivanja i datum prijema:",
            "Naziv proizvoda i kolicina:",
          ],
        },
        {
          title: "Izjava",
          paragraphs: [
            `Ovim obavestavam trgovca ${merchant.legalName} da odustajem od ugovora o kupovini navedene robe, u skladu sa vazecim propisima i objavljenim uslovima kupovine.`,
            "Datum podnosenja izjave:",
            "Potpis kupca, ukoliko se obrazac dostavlja na papiru:",
          ],
        },
      ]}
    />
  );
}
