export function getMerchantInfo() {
  return {
    legalName: process.env.MERCHANT_LEGAL_NAME?.trim() || "Apotekarska ustanova Kalitea Plus",
    address: process.env.MERCHANT_ADDRESS?.trim() || "Kosut Lajosa 14a, Nova Crnja",
    activityCode: process.env.MERCHANT_ACTIVITY_CODE?.trim() || "4773",
    registrationNumber: process.env.MERCHANT_REGISTRATION_NUMBER?.trim() || "26002460",
    pib: process.env.MERCHANT_PIB?.trim() || "115592494",
    phone: process.env.MERCHANT_PHONE?.trim() || "+381 23 815 105",
    email: process.env.MERCHANT_EMAIL?.trim() || "apotekaronline@gmail.com",
    website: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://apotekar-online.rs",
  };
}
