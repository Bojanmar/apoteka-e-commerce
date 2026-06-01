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
  items: OrderEmailItem[];
};

const formatter = new Intl.NumberFormat("sr-RS", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const DEFAULT_SMTP_HOST = "smtp.gmail.com";
const DEFAULT_SMTP_PORT = 465;
const DEFAULT_SENDER_NAME = "Apoteka Kalitea";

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

  const customerSubject = `Potvrda porudzbine #${shortOrderId(order.id)} - Kalitea plus`;
  const pharmacySubject = `Nova porudzbina #${shortOrderId(order.id)} - ${order.customerName}`;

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
    `Vasa porudzbina #${shortOrderId(order.id)} je uspesno primljena.`,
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
    `Nova porudzbina #${shortOrderId(order.id)}`,
    "",
    `Kupac: ${order.customerName}`,
    `Telefon: ${order.phone}`,
    `Email: ${order.email ?? "-"}`,
    `Adresa: ${order.address}, ${order.city}${order.postalCode ? ` ${order.postalCode}` : ""}`,
    `Placanje: ${paymentLabel(order.paymentMethod)}`,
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

function renderCustomerHtml(order: OrderEmailData) {
  return renderOrderHtml({
    title: "Porudzbina je uspesno primljena",
    intro: `Postovani/a ${escapeHtml(order.customerName)}, hvala na porudzbini. Ocekivano vreme dostave je ${escapeHtml(getDeliveryDays())}.`,
    order,
    showCustomer: false,
  });
}

function renderPharmacyHtml(order: OrderEmailData) {
  return renderOrderHtml({
    title: `Nova porudzbina #${shortOrderId(order.id)}`,
    intro: "Stigla je nova webshop porudzbina.",
    order,
    showCustomer: true,
  });
}

function renderOrderHtml({
  title,
  intro,
  order,
  showCustomer,
}: {
  title: string;
  intro: string;
  order: OrderEmailData;
  showCustomer: boolean;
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
        ${
          showCustomer
            ? `<div style="margin:0 0 20px;padding:14px;border:1px solid #ece6dd;background:#fbf8f4;">
                <strong>${escapeHtml(order.customerName)}</strong><br>
                ${escapeHtml(order.phone)}<br>
                ${escapeHtml(order.email ?? "-")}<br>
                ${escapeHtml(order.address)}, ${escapeHtml(order.city)} ${escapeHtml(order.postalCode ?? "")}<br>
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
        <p style="margin:24px 0 0;color:#7a746b;font-size:12px;">Informacije na sajtu nisu zamena za savet lekara ili farmaceuta.</p>
      </div>
    </div>`;
}

function paymentText(paymentMethod: OrderEmailData["paymentMethod"]) {
  if (paymentMethod === "kartica") {
    return "Placanje karticom je evidentirano. Porudzbina se obradjuje nakon potvrde placanja.";
  }

  return "Placanje pouzecem prilikom preuzimanja/dostave.";
}

function paymentLabel(paymentMethod: OrderEmailData["paymentMethod"]) {
  return paymentMethod === "kartica" ? "Karticno placanje" : "Placanje pouzecem";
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

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
