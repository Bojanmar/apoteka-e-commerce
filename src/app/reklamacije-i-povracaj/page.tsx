import { LegalPage } from "@/components/legal-page";
import Link from "next/link";
import { getMerchantInfo } from "@/lib/merchant-info";

export const metadata = {
  title: "Reklamacije i povraćaj | Kalitea plus",
  description: "Informacije o reklamacijama i povraćaju proizvoda.",
  alternates: {
    canonical: "/reklamacije-i-povracaj",
  },
};

export default function ReturnsPage() {
  const merchant = getMerchantInfo();
  return (
    <LegalPage
      eyebrow="Podrska"
      title="Reklamacije i povraćaj"
      intro="Za reklamacije, oštećenja pošiljke ili pogrešno isporučene proizvode kupac treba da kontaktira apoteku što pre nakon prijema."
      sections={[
        {
          title: "Prijava reklamacije",
          paragraphs: [
            "Reklamaciju je potrebno prijaviti putem telefona ili emaila uz broj porudžbine, opis problema i fotografiju ukoliko je relevantna.",
            "Apoteka proverava prijavu i kontaktira kupca radi daljih koraka.",
          ],
        },
        {
          title: "Ogranicenja",
          paragraphs: [
            "Zbog prirode apotekarskih proizvoda, povraćaj može biti ograničen za otvorene, upotrebljene ili higijenski osetljive proizvode.",
            "Svaki zahtev se razmatra u skladu sa važećim propisima i stanjem proizvoda.",
          ],
        },
        {
          title: "Povraćaj kartičnog plaćanja",
          paragraphs: [
            "Kod porudžbine plaćene karticom, odobren povraćaj sredstava izvršava se isključivo na račun kartice kojom je izvršeno originalno plaćanje.",
            "Rok obrade povraćaja zavisi od banke i kartične organizacije. Trgovac će kupcu dostaviti potvrdu o pokrenutom povraćaju.",
          ],
        },
        {
          title: "Odustanak od kupovine",
          paragraphs: [
            "Kupac može podneti izjavu o odustanku u skladu sa važećim propisima, uz uvažavanje zakonskih izuzetaka za robu koja zbog svoje prirode, zdravlja ili higijenskih razloga nije podobna za vraćanje.",
            <>Preuzmite <Link href="/obrazac-za-odustanak" className="font-medium text-[#1F2A44] underline">obrazac za odustanak</Link> i pošaljite ga na <a href={`mailto:${merchant.email}`} className="font-medium text-[#1F2A44] underline">{merchant.email}</a>.</>,
          ],
        },
        {
          title: "Ostecena posiljka",
          paragraphs: [
            "Ako je pošiljka vidno oštećena prilikom preuzimanja, kupac treba da sačuva ambalažu i odmah obavesti apoteku.",
            "Apoteka će pomoći u proveri pošiljke i daljoj komunikaciji sa dostavnom službom.",
          ],
        },
      ]}
    />
  );
}
