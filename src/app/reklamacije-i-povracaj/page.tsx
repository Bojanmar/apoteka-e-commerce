import { LegalPage } from "@/components/legal-page";

export const metadata = {
  title: "Reklamacije i povracaj | Kalitea plus",
  description: "Informacije o reklamacijama i povracaju proizvoda.",
  alternates: {
    canonical: "/reklamacije-i-povracaj",
  },
};

export default function ReturnsPage() {
  return (
    <LegalPage
      eyebrow="Podrska"
      title="Reklamacije i povracaj"
      intro="Za reklamacije, ostecenja posiljke ili pogresno isporucene proizvode kupac treba da kontaktira apoteku sto pre nakon prijema."
      sections={[
        {
          title: "Prijava reklamacije",
          paragraphs: [
            "Reklamaciju je potrebno prijaviti putem telefona ili emaila uz broj porudzbine, opis problema i fotografiju ukoliko je relevantna.",
            "Apoteka proverava prijavu i kontaktira kupca radi daljih koraka.",
          ],
        },
        {
          title: "Ogranicenja",
          paragraphs: [
            "Zbog prirode apotekarskih proizvoda, povracaj moze biti ogranicen za otvorene, upotrebljene ili higijenski osetljive proizvode.",
            "Svaki zahtev se razmatra u skladu sa vazecim propisima i stanjem proizvoda.",
          ],
        },
        {
          title: "Ostecena posiljka",
          paragraphs: [
            "Ako je posiljka vidno ostecena prilikom preuzimanja, kupac treba da sacuva ambalazu i odmah obavesti apoteku.",
            "Apoteka ce pomoci u proveri posiljke i daljoj komunikaciji sa dostavnom sluzbom.",
          ],
        },
      ]}
    />
  );
}
