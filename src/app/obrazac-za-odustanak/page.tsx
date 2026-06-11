import Link from "next/link";
import { Download } from "lucide-react";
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
      intro={`Preuzmite i popunite obrazac, pa ga posaljite na ${merchant.email}. Trgovac ce potvrditi prijem i obavestiti vas o daljem postupku.`}
      action={
        <Link
          href="/obrazac-za-odustanak.pdf"
          download
          className="inline-flex h-12 items-center justify-center gap-2 bg-[#1F2A44] px-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#24324A]"
        >
          <Download className="h-4 w-4" />
          Preuzmi PDF obrazac
        </Link>
      }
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
          title: "Podaci o porudžbini",
          paragraphs: [
            "Broj porudžbine:",
            "Datum porucivanja i datum prijema:",
            "Naziv proizvoda i količina:",
          ],
        },
        {
          title: "Izjava",
          paragraphs: [
            `Ovim obaveštavam trgovca ${merchant.legalName} da odustajem od ugovora o kupovini navedene robe, u skladu sa važećim propisima i objavljenim uslovima kupovine.`,
            "Datum podnosenja izjave:",
            "Potpis kupca, ukoliko se obrazac dostavlja na papiru:",
          ],
        },
      ]}
    />
  );
}
