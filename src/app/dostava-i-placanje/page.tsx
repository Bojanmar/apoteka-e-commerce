import { LegalPage } from "@/components/legal-page";
import { PaymentBrandLogos } from "@/components/payment-brand-logos";
import { FREE_DELIVERY_THRESHOLD, getDeliveryDays, getDeliveryPrice } from "@/lib/order-settings";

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
          title: "Placanje pouzecem",
          paragraphs: [
            "Kod placanja pouzecem ukupan iznos obuhvata cenu proizvoda i cenu dostave.",
            "Kupac placa prilikom preuzimanja ili dostave, u skladu sa uslovima kurirske sluzbe.",
          ],
        },
        {
          title: "Karticno placanje",
          paragraphs: [
            "Karticno placanje se obavlja preusmeravanjem na zasticenu Payspot stranicu. Podaci platne kartice nisu dostupni nasem sistemu.",
            "Sva placanja se izvrsavaju u dinarima (RSD). Nakon uspesnog placanja kupac dobija potvrdu na sajtu i email adresu.",
          ],
        },
      ]}
    />
  );
}
