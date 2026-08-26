import nodemailer from "nodemailer";
import { getDeliveryDays } from "@/lib/order-settings";

export type OrderEmailItem = {
  name: string;
  sku?: string | null;
  price: number;
  quantity: number;
};

export type OrderEmailData = {
  id: string;
  customerName: string;
  phone: string;
  email: string | null;
  address: string;
  city: string;
  postalCode: string | null;
  paymentMethod: "pouzecem" | "kartica";
  deliveryPrice: number;
  subtotal: number;
  total: number;
  note: string | null;
  marketingConsent?: boolean;
  items: OrderEmailItem[];
};

export type PaymentConfirmationData = {
  paymentType: "card" | "ips";
  transactionId: string;
  authorizationNumber: string;
  transactionDate: string;
  result: string;
  maskedPan?: string;
  cardBrand?: string;
};

const formatter = new Intl.NumberFormat("sr-RS", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const DEFAULT_SMTP_HOST = "smtp.gmail.com";
const DEFAULT_SMTP_PORT = 465;
const DEFAULT_SENDER_NAME = "Apoteka Kalitea Plus";

export function isOrderEmailConfigured() {
  return Boolean(getSmtpConfig());
}

export async function sendOrderEmails(order: OrderEmailData) {
  const config = getSmtpConfig();

  if (!config) {
    console.warn("Order emails skipped: SMTP env vars are not configured.");
    return;
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  const customerSubject = `Potvrda porudžbine #${shortOrderId(order.id)} - Kalitea plus`;
  const pharmacySubject = `Nova porudžbina #${shortOrderId(order.id)} - ${order.customerName}`;

  const messages = [];
  if (order.email) {
    messages.push(
      transporter.sendMail({
        from: config.from,
        to: order.email,
        subject: customerSubject,
        text: renderCustomerText(order),
        html: renderCustomerHtml(order),
      })
    );
  }

  if (config.pharmacyEmail) {
    messages.push(
      transporter.sendMail({
        from: config.from,
        to: config.pharmacyEmail,
        replyTo: order.email ?? undefined,
        subject: pharmacySubject,
        text: renderPharmacyText(order),
        html: renderPharmacyHtml(order),
      })
    );
  }

  await Promise.all(messages);
}

export async function sendPaymentConfirmationEmails(order: OrderEmailData, payment: PaymentConfirmationData) {
  const config = getSmtpConfig();

  if (!config) {
    console.warn("Payment confirmation emails skipped: SMTP env vars are not configured.");
    return;
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  const messages = [];
  if (order.email) {
    messages.push(
      transporter.sendMail({
        from: config.from,
        to: order.email,
        subject: `Potvrda plaćanja #${shortOrderId(order.id)} - Kalitea plus`,
        text: renderPaymentConfirmationText(order, payment),
        html: renderPaymentConfirmationHtml(order, payment),
      })
    );
  }

  if (config.pharmacyEmail) {
    messages.push(
      transporter.sendMail({
        from: config.from,
        to: config.pharmacyEmail,
        replyTo: order.email ?? undefined,
        subject: `Plaćena porudžbina #${shortOrderId(order.id)} - ${order.customerName}`,
        text: renderPharmacyText(order),
        html: renderPharmacyHtml(order),
      })
    );
  }

  await Promise.all(messages);
}

export async function sendContactEmail(message: { name: string; email: string; text: string }) {
  const config = getSmtpConfig();
  if (!config?.pharmacyEmail) throw new Error("Contact email is not configured.");

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  await transporter.sendMail({
    from: config.from,
    to: config.pharmacyEmail,
    replyTo: message.email,
    subject: `Kontakt sa sajta - ${message.name}`,
    text: [`Ime: ${message.name}`, `Email: ${message.email}`, "", message.text].join("\n"),
    html: `<p><strong>Ime:</strong> ${escapeHtml(message.name)}</p><p><strong>Email:</strong> ${escapeHtml(message.email)}</p><p>${escapeHtml(message.text).replaceAll("\n", "<br>")}</p>`,
  });
}

function getSmtpConfig() {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "");

  if (!user || !pass) return null;

  const port = Number(process.env.SMTP_PORT || DEFAULT_SMTP_PORT);
  const safePort = Number.isFinite(port) && port > 0 ? port : DEFAULT_SMTP_PORT;
  const host = process.env.SMTP_HOST?.trim() || DEFAULT_SMTP_HOST;
  const from = process.env.SMTP_FROM?.trim() || `${DEFAULT_SENDER_NAME} <${user}>`;
  const pharmacyEmail = process.env.PHARMACY_ORDER_EMAIL?.trim() || user;

  return {
    host,
    port: safePort,
    user,
    pass,
    from,
    pharmacyEmail,
  };
}

function renderCustomerText(order: OrderEmailData) {
  return [
    `Postovani/a ${order.customerName},`,
    "",
    `Vaša porudžbina #${shortOrderId(order.id)} je uspešno primljena.`,
    `Ocekivano vreme dostave: ${getDeliveryDays()}.`,
    paymentText(order.paymentMethod),
    "",
    "Stavke:",
    ...order.items.map((item) => `- ${item.name} x ${formatQuantity(item.quantity)} = ${formatPrice(item.price * item.quantity)}`),
    "",
    `Medjuzbir: ${formatPrice(order.subtotal)}`,
    `Dostava: ${formatPrice(order.deliveryPrice)}`,
    `Ukupno: ${formatPrice(order.total)}`,
    "",
    `Dostava: ${order.address}, ${order.city}${order.postalCode ? ` ${order.postalCode}` : ""}`,
    order.note ? `Napomena: ${order.note}` : "",
    "",
    "Informacije na sajtu nisu zamena za savet lekara ili farmaceuta.",
    "Kalitea plus",
  ]
    .filter(Boolean)
    .join("\n");
}

function renderPharmacyText(order: OrderEmailData) {
  return [
    `Nova porudžbina #${shortOrderId(order.id)}`,
    "",
    `Kupac: ${order.customerName}`,
    `Telefon: ${order.phone}`,
    `Email: ${order.email ?? "-"}`,
    `Adresa: ${order.address}, ${order.city}${order.postalCode ? ` ${order.postalCode}` : ""}`,
    `Plaćanje: ${paymentLabel(order.paymentMethod)}`,
    `Marketing pristanak: ${order.marketingConsent ? "Da" : "Ne"}`,
    order.note ? `Napomena: ${order.note}` : "Napomena: -",
    "",
    "Stavke:",
    ...order.items.map((item) => `- ${item.name}${item.sku ? ` (${item.sku})` : ""} x ${formatQuantity(item.quantity)} = ${formatPrice(item.price * item.quantity)}`),
    "",
    `Medjuzbir: ${formatPrice(order.subtotal)}`,
    `Dostava: ${formatPrice(order.deliveryPrice)}`,
    `Ukupno: ${formatPrice(order.total)}`,
  ].join("\n");
}

function renderPaymentConfirmationText(order: OrderEmailData, payment: PaymentConfirmationData) {
  return [
    `Postovani/a ${order.customerName},`,
    "",
    payment.paymentType === "ips"
      ? "IPS plaćanje je uspešno izvršeno."
      : "Transakcija je uspešna. Račun vaše platne kartice je zadužen.",
    "",
    `Broj porudžbine: ${order.id}`,
    `ID transakcije: ${payment.transactionId}`,
    `Vreme transakcije: ${payment.transactionDate}`,
    `Status transakcije: ${payment.result}`,
    `Autorizacioni broj: ${payment.authorizationNumber}`,
    payment.cardBrand || payment.maskedPan
      ? `Podaci o kartici: ${[payment.cardBrand, payment.maskedPan].filter(Boolean).join(", ")}`
      : "",
    "",
    "Stavke:",
    ...order.items.map((item) => `- ${item.name} x ${formatQuantity(item.quantity)} = ${formatPrice(item.price * item.quantity)}`),
    "",
    `Medjuzbir: ${formatPrice(order.subtotal)}`,
    `Dostava: ${formatPrice(order.deliveryPrice)}`,
    `Ukupno: ${formatPrice(order.total)} (PDV je ukljucen u cenu)`,
    "",
    `Kupac: ${order.customerName}, ${order.email ?? "-"}`,
    `Adresa za dostavu: ${order.address}, ${order.city}${order.postalCode ? ` ${order.postalCode}` : ""}`,
    "",
    merchantDetailsText(),
    `Obrazac za odustanak: ${getSiteUrl()}/obrazac-za-odustanak`,
  ]
    .filter(Boolean)
    .join("\n");
}

function renderCustomerHtml(order: OrderEmailData) {
  return renderOrderHtml({
    title: "Porudžbina je uspešno primljena",
    intro: `Poštovani/a ${escapeHtml(order.customerName)}, hvala na porudžbini. Očekivano vreme dostave je ${escapeHtml(getDeliveryDays())}.`,
    order,
    showCustomer: false,
  });
}

function renderPharmacyHtml(order: OrderEmailData) {
  return renderOrderHtml({
    title: `Nova porudžbina #${shortOrderId(order.id)}`,
    intro: "Stigla je nova webshop porudžbina.",
    order,
    showCustomer: true,
  });
}

function renderPaymentConfirmationHtml(order: OrderEmailData, payment: PaymentConfirmationData) {
  const transactionDetails = `
    <div style="margin:0 0 20px;padding:14px;border:1px solid #ece6dd;background:#fbf8f4;">
      <strong>${payment.paymentType === "ips" ? "IPS plaćanje je uspešno izvršeno." : "Transakcija je uspešna. Račun vaše platne kartice je zadužen."}</strong><br>
      Broj porudžbine: ${escapeHtml(order.id)}<br>
      ID transakcije: ${escapeHtml(payment.transactionId)}<br>
      Vreme transakcije: ${escapeHtml(payment.transactionDate)}<br>
      Status: ${escapeHtml(payment.result)}<br>
      Autorizacioni broj: ${escapeHtml(payment.authorizationNumber)}<br>
      ${
        payment.cardBrand || payment.maskedPan
          ? `Kartica: ${escapeHtml([payment.cardBrand, payment.maskedPan].filter(Boolean).join(", "))}<br>`
          : ""
      }
    </div>`;

  return renderOrderHtml({
    title: `Potvrda plaćanja #${shortOrderId(order.id)}`,
    intro: `Poštovani/a ${escapeHtml(order.customerName)}, uspešno ste izvršili plaćanje.`,
    order,
    showCustomer: true,
    extraHtml: transactionDetails,
    footerHtml: `<p style="margin:12px 0 0;color:#7a746b;font-size:12px;">${escapeHtml(merchantDetailsText())}</p>
      <p style="margin:8px 0 0;font-size:12px;"><a href="${getSiteUrl()}/obrazac-za-odustanak">Obrazac za odustanak</a></p>`,
  });
}

function renderOrderHtml({
  title,
  intro,
  order,
  showCustomer,
  extraHtml = "",
  footerHtml = "",
}: {
  title: string;
  intro: string;
  order: OrderEmailData;
  showCustomer: boolean;
  extraHtml?: string;
  footerHtml?: string;
}) {
  const rows = order.items
    .map(
      (item) => `
        <tr>
          <td style="padding:10px;border-bottom:1px solid #ece6dd;">${escapeHtml(item.name)}${item.sku ? `<br><small>${escapeHtml(item.sku)}</small>` : ""}</td>
          <td style="padding:10px;border-bottom:1px solid #ece6dd;text-align:center;">${formatQuantity(item.quantity)}</td>
          <td style="padding:10px;border-bottom:1px solid #ece6dd;text-align:right;">${formatPrice(item.price * item.quantity)}</td>
        </tr>`
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;color:#1f2a44;line-height:1.55;background:#fbf8f4;padding:24px;">
      <div style="max-width:680px;margin:0 auto;background:#fdfcf8;border:1px solid #ece6dd;padding:24px;">
        <p style="margin:0 0 8px;color:#6f8f72;letter-spacing:3px;text-transform:uppercase;font-size:11px;">Kalitea plus</p>
        <h1 style="margin:0 0 12px;font-size:28px;font-weight:400;">${escapeHtml(title)}</h1>
        <p style="margin:0 0 20px;color:#5f5a52;">${intro}</p>
        ${extraHtml}
        ${
          showCustomer
            ? `<div style="margin:0 0 20px;padding:14px;border:1px solid #ece6dd;background:#fbf8f4;">
                <strong>${escapeHtml(order.customerName)}</strong><br>
                ${escapeHtml(order.phone)}<br>
                ${escapeHtml(order.email ?? "-")}<br>
                ${escapeHtml(order.address)}, ${escapeHtml(order.city)} ${escapeHtml(order.postalCode ?? "")}<br>
                Marketing pristanak: ${order.marketingConsent ? "Da" : "Ne"}<br>
                Napomena: ${escapeHtml(order.note ?? "-")}
              </div>`
            : `<p style="margin:0 0 20px;color:#5f5a52;">${escapeHtml(paymentText(order.paymentMethod))}</p>`
        }
        <table style="width:100%;border-collapse:collapse;margin:0 0 20px;">
          <thead>
            <tr>
              <th style="padding:10px;border-bottom:1px solid #d7c9b7;text-align:left;">Artikal</th>
              <th style="padding:10px;border-bottom:1px solid #d7c9b7;text-align:center;">Kol.</th>
              <th style="padding:10px;border-bottom:1px solid #d7c9b7;text-align:right;">Cena</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <p style="margin:0;text-align:right;">Medjuzbir: <strong>${formatPrice(order.subtotal)}</strong></p>
        <p style="margin:4px 0 0;text-align:right;">Dostava: <strong>${formatPrice(order.deliveryPrice)}</strong></p>
        <p style="margin:8px 0 0;text-align:right;font-size:20px;">Ukupno: <strong>${formatPrice(order.total)}</strong></p>
        <p style="margin:6px 0 0;text-align:right;color:#7a746b;font-size:12px;">PDV je ukljucen u cenu.</p>
        <p style="margin:24px 0 0;color:#7a746b;font-size:12px;">Informacije na sajtu nisu zamena za savet lekara ili farmaceuta.</p>
        ${footerHtml}
      </div>
    </div>`;
}

function paymentText(paymentMethod: OrderEmailData["paymentMethod"]) {
  if (paymentMethod === "kartica") {
    return "Plaćanje karticom je evidentirano. Porudžbina se obrađuje nakon potvrde plaćanja.";
  }

  return "Plaćanje pouzećem prilikom preuzimanja/dostave.";
}

function paymentLabel(paymentMethod: OrderEmailData["paymentMethod"]) {
  return paymentMethod === "kartica" ? "Online plaćanje" : "Plaćanje pouzećem";
}

function formatPrice(value: number) {
  return `${formatter.format(value)} RSD`;
}

function formatQuantity(value: number) {
  return formatter.format(value);
}

function shortOrderId(value: string) {
  return value.slice(0, 8).toUpperCase();
}

function merchantDetailsText() {
  const name = process.env.MERCHANT_LEGAL_NAME?.trim() || "Apotekarska ustanova Kalitea Plus";
  const pib = process.env.MERCHANT_PIB?.trim() || "115592494";
  const address = process.env.MERCHANT_ADDRESS?.trim() || "Kosut Lajosa 14a, Nova Crnja";
  return `Trgovac: ${name}, ${pib}, ${address}`;
}

function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://apotekar-online.rs").replace(/\/$/, "");
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
