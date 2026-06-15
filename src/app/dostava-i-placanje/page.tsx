import { LegalPage } from "@/components/legal-page";
import { PaymentBrandLogos } from "@/components/payment-brand-logos";
import { FREE_DELIVERY_THRESHOLD, getDeliveryDays, getDeliveryPrice } from "@/lib/order-settings";

export const metadata = {
  title: "Dostava i plaćanje | Kalitea plus",
  description: "Informacije o dostavi i načinima plaćanja.",
  alternates: {
    canonical: "/dostava-i-placanje",
  },
};

export default function DeliveryPaymentPage() {
  const deliveryPrice = getDeliveryPrice();

  return (
    <LegalPage
      eyebrow="Dostava"
      title="Dostava i plaćanje"
      intro="Dostupno je plaćanje pouzećem i online plaćanje karticom, metodom IPS Skeniraj ili dostupnim digitalnim novčanikom."
      action={<PaymentBrandLogos showSecurity />}
      sections={[
        {
          title: "Dostava",
          paragraphs: [
            `Ocekivano vreme dostave je ${getDeliveryDays()}, osim u slucaju praznika, vikenda ili posebnih operativnih okolnosti.`,
            `Cena dostave je ${deliveryPrice} RSD. Za porudžbine preko ${FREE_DELIVERY_THRESHOLD.toLocaleString("sr-RS")} RSD dostava je besplatna.`,
            "Isporuka se trenutno obavlja na teritoriji Republike Srbije. Za poznata ogranicenja, posebne uslove ili nemogucnost dostave trgovac ce kontaktirati kupca pre slanja.",
          ],
        },
        {
          title: "Plaćanje pouzećem",
          paragraphs: [
            "Kod plaćanja pouzećem ukupan iznos obuhvata cenu proizvoda i cenu dostave.",
            "Kupac plaća prilikom preuzimanja ili dostave, u skladu sa uslovima kurirske službe.",
          ],
        },
        {
          title: "Online plaćanje",
          paragraphs: [
            "Kartično plaćanje obrađuju PaySpot i Raiffeisen banka. Kartični podaci unose se na zaštićenoj stranici banke i nisu dostupni našem sistemu.",
            "IPS Skeniraj plaćanje vrši se skeniranjem IPS QR koda i potvrdom u aplikaciji mobilnog bankarstva.",
            "Sva plaćanja se izvršavaju u dinarima (RSD). Nakon uspešnog plaćanja kupac dobija potvrdu na sajtu i email adresu.",
          ],
        },
      ]}
    />
  );
}
