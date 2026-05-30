import { LegalPage } from "@/components/legal-page";
import { getDeliveryDays, getDeliveryPrice } from "@/lib/order-settings";

export const metadata = {
  title: "Dostava i placanje | Kalitea plus",
  description: "Informacije o dostavi i nacinima placanja.",
  alternates: {
    canonical: "/dostava-i-placanje",
  },
};

export default function DeliveryPaymentPage() {
  const deliveryPrice = getDeliveryPrice();

  return (
    <LegalPage
      eyebrow="Dostava"
      title="Dostava i placanje"
      intro="Trenutno je aktivno placanje pouzecem, dok ce karticno placanje biti dodato nakon Payspot integracije."
      sections={[
        {
          title: "Dostava",
          paragraphs: [
            `Ocekivano vreme dostave je ${getDeliveryDays()}, osim u slucaju praznika, vikenda ili posebnih operativnih okolnosti.`,
            `Cena dostave je trenutno ${deliveryPrice} RSD, dok klijent ne potvrdi drugaciji iznos.`,
          ],
        },
        {
          title: "Placanje pouzecem",
          paragraphs: [
            "Kod placanja pouzecem ukupan iznos obuhvata cenu proizvoda i cenu dostave.",
            "Kupac placa prilikom preuzimanja ili dostave, u skladu sa uslovima kurirske sluzbe.",
          ],
        },
        {
          title: "Karticno placanje",
          paragraphs: [
            "Karticno placanje je trenutno oznaceno kao uskoro i nije dostupno kupcima.",
            "Nakon Payspot integracije porudzbina ce se potvrditi i email ce se slati nakon uspesne potvrde placanja.",
          ],
        },
      ]}
    />
  );
}
