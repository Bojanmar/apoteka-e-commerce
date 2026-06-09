import { LegalPage } from "@/components/legal-page";
import { getMerchantInfo } from "@/lib/merchant-info";

export const metadata = {
  title: "Uslovi kupovine | Kalitea plus",
  description: "Osnovni uslovi online kupovine u apoteci Kalitea plus.",
  alternates: {
    canonical: "/uslovi-kupovine",
  },
};

export default function TermsPage() {
  const merchant = getMerchantInfo();

  return (
    <LegalPage
      eyebrow="Kupovina"
      title="Uslovi kupovine"
      intro="Ova stranica opisuje osnovna pravila porucivanja putem online apoteke Kalitea plus."
      sections={[
        {
          title: "Podaci o trgovcu",
          paragraphs: [
            `Pun naziv: ${merchant.legalName}. Adresa: ${merchant.address}.`,
            `Maticni broj: ${merchant.registrationNumber}. PIB: ${merchant.pib}. Sifra delatnosti: ${merchant.activityCode}.`,
            `Web adresa: ${merchant.website}. Kontakt telefon: ${merchant.phone}. Kontakt email: ${merchant.email}.`,
          ],
        },
        {
          title: "Porucivanje",
          paragraphs: [
            "Kupac porudzbinu kreira izborom proizvoda, unosom kontakt podataka i potvrdom checkout forme.",
            "Neposredno pre potvrde kupcu su prikazani proizvodi, kolicine, pojedinacne cene, dostava i ukupan iznos. PDV je ukljucen u prikazane cene.",
            "Kupac mora eksplicitno prihvatiti ove uslove pre potvrde porudzbine sa obavezom placanja.",
          ],
        },
        {
          title: "Cene i dostupnost",
          paragraphs: [
            "Sve cene na sajtu iskazane su u dinarima (RSD) i ukljucuju PDV.",
            "Dostupnost proizvoda i konacan iznos porudzbine proveravaju se prilikom potvrde kupovine. Ako poruceni proizvod vise nije dostupan, kupac ce biti blagovremeno obavesten.",
          ],
        },
        {
          title: "Karticno placanje i potvrda",
          paragraphs: [
            "Sva karticna placanja izvrsavaju se u lokalnoj valuti Republike Srbije, dinarima (RSD).",
            "Prilikom unosenja podataka o platnoj kartici poverljive informacije prenose se u zasticenoj formi. Podaci o platnoj kartici ni u jednom trenutku nisu dostupni sistemu trgovca.",
            "Nakon uspesnog karticnog placanja kupcu se na sajtu i emailom dostavlja potvrda sa specifikacijom porudzbine i podacima o transakciji.",
          ],
        },
        {
          title: "Povracaj sredstava",
          paragraphs: [
            "U slucaju povracaja robe i sredstava kupcu koji je prethodno platio karticom, povracaj se vrsi iskljucivo preko iste karticne metode, odnosno banka na zahtev trgovca vrsi povracaj na racun korisnika platne kartice.",
            "Zahtev za reklamaciju ili povracaj podnosi se putem navedenog kontakt telefona ili email adrese, uz broj porudzbine i opis zahteva.",
          ],
        },
        {
          title: "Ogranicenja prodaje i isporuke",
          paragraphs: [
            "Webshop karticnim putem nudi samo proizvode cija je prodaja putem interneta dozvoljena. Lekovi i druge zakonom zabranjene kategorije nisu predmet karticne online prodaje.",
            "Isporuka se trenutno obavlja na teritoriji Republike Srbije. Kupac ne moze menjati adresu dostave nakon uspesnog karticnog placanja bez prethodne provere trgovca.",
          ],
        },
      ]}
    />
  );
}
