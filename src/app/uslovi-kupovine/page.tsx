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
            "Kupac porudžbinu kreira izborom proizvoda, unosom kontakt podataka i potvrdom checkout forme.",
            "Neposredno pre potvrde kupcu su prikazani proizvodi, količine, pojedinačne cene, dostava i ukupan iznos. PDV je uključen u prikazane cene.",
            "Kupac mora eksplicitno prihvatiti ove uslove pre potvrde porudžbine sa obavezom plaćanja.",
          ],
        },
        {
          title: "Cene i dostupnost",
          paragraphs: [
            "Sve cene na sajtu iskazane su u dinarima (RSD) i uključuju PDV.",
            "Dostupnost proizvoda i konačan iznos porudžbine proveravaju se prilikom potvrde kupovine. Ako poručeni proizvod više nije dostupan, kupac će biti blagovremeno obavešten.",
          ],
        },
        {
          title: "Kartično plaćanje i potvrda",
          paragraphs: [
            "Sva kartična plaćanja izvršavaju se u lokalnoj valuti Republike Srbije, dinarima (RSD).",
            "Prilikom unošenja podataka o platnoj kartici poverljive informacije prenose se u zaštićenoj formi. Podaci o platnoj kartici ni u jednom trenutku nisu dostupni sistemu trgovca.",
            "Nakon uspešnog kartičnog plaćanja kupcu se na sajtu i emailom dostavlja potvrda sa specifikacijom porudžbine i podacima o transakciji.",
          ],
        },
        {
          title: "Povracaj sredstava",
          paragraphs: [
            "U slučaju povraćaja robe i sredstava kupcu koji je prethodno platio karticom, povraćaj se vrši isključivo preko iste kartične metode, odnosno banka na zahtev trgovca vrši povraćaj na račun korisnika platne kartice.",
            "Zahtev za reklamaciju ili povraćaj podnosi se putem navedenog kontakt telefona ili email adrese, uz broj porudžbine i opis zahteva.",
          ],
        },
        {
          title: "Ogranicenja prodaje i isporuke",
          paragraphs: [
            "Webshop kartičnim putem nudi samo proizvode čija je prodaja putem interneta dozvoljena. Lekovi i druge zakonom zabranjene kategorije nisu predmet kartične online prodaje.",
            "Isporuka se trenutno obavlja na teritoriji Republike Srbije. Kupac ne može menjati adresu dostave nakon uspešnog kartičnog plaćanja bez prethodne provere trgovca.",
          ],
        },
      ]}
    />
  );
}
