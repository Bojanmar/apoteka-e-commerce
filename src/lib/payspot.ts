import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { absoluteUrl } from "@/lib/seo";

const PAYSPOT_TEST_SUBMIT_URL = "https://test.nsgway.rs:50009/api/ecommerce/submit";
const PAYSPOT_PRODUCTION_SUBMIT_URL = "https://www.nsgway.rs:50010/api/ecommerce/submit";
const RSD_CURRENCY_CODE = "941";

export type PayspotCallbackData = {
  orderID: string;
  shopID?: string;
  authNumber?: string;
  amount: string;
  currency: string;
  transactionID?: string;
  result: string;
  transactionDate?: string;
  paySpotOrderID?: string;
  rnd?: string;
  hash: string;
  maskedPan?: string;
  expiryDate?: string;
  cardBrand?: string;
  terminalID?: string;
};

export type PayspotPaymentType = "card" | "ips";

export function isPayspotConfigured() {
  return Boolean(
    process.env.PAYSPOT_COMPANY_ID?.trim() &&
      process.env.PAYSPOT_SECRET_KEY?.trim() &&
      process.env.PAYSPOT_CALLBACK_SECRET?.trim()
  );
}

export function createPayspotOrderId() {
  return `KP${randomBytes(9).toString("hex").toUpperCase()}`;
}

export function getPayspotSubmitFields(order: {
  id: string;
  payspotOrderId: string;
  total: number;
  email: string;
  accessToken: string;
}) {
  const companyID = requireEnv("PAYSPOT_COMPANY_ID");
  const secretKey = requireEnv("PAYSPOT_SECRET_KEY");
  const rnd = randomBytes(15).toString("base64url").slice(0, 20);
  const currentDate = formatUtcDate(new Date());
  const merchantOrderAmount = formatPayspotAmount(order.total);
  const resultQuery = `order=${order.id}&token=${encodeURIComponent(order.accessToken)}`;

  return {
    action:
      process.env.PAYSPOT_ENV?.trim().toLowerCase() === "production"
        ? PAYSPOT_PRODUCTION_SUBMIT_URL
        : PAYSPOT_TEST_SUBMIT_URL,
    fields: {
      companyId: companyID,
      merchantOrderID: order.payspotOrderId,
      merchantOrderAmount,
      merchantCurrencyCode: RSD_CURRENCY_CODE,
      language: "1",
      email: order.email,
      successURL: absoluteUrl(`/placanje/uspesno?${resultQuery}`),
      cancelURL: absoluteUrl(`/placanje/otkazano?${resultQuery}`),
      errorURL: absoluteUrl(`/placanje/neuspesno?${resultQuery}`),
      returnURL: absoluteUrl(`/placanje/rezultat?${resultQuery}`),
      requestType: "11",
      paymentPurpose: `Porudžbina ${order.id.slice(0, 8).toUpperCase()}`,
      timeout: "600",
      currentDate,
      rnd,
      hash: createPayspotHash([rnd, currentDate, order.payspotOrderId, merchantOrderAmount, secretKey]),
    },
  };
}

export function getPayspotCallbackPaymentType(data: PayspotCallbackData): PayspotPaymentType | null {
  if (data.paySpotOrderID && data.rnd) return "ips";
  if (data.shopID) return "card";
  return null;
}

export function verifyPayspotCallback(data: PayspotCallbackData) {
  const secret = process.env.PAYSPOT_CALLBACK_SECRET?.trim();
  const paymentType = getPayspotCallbackPaymentType(data);
  if (!secret || !paymentType || !data.hash || !data.orderID || !data.amount || !data.result) return false;

  const expected =
    paymentType === "ips"
      ? createPayspotHash([data.rnd!, data.paySpotOrderID!, data.orderID, secret])
      : createPayspotHash([data.orderID, data.shopID!, data.amount, data.result, secret]);
  const expectedBuffer = Buffer.from(expected);
  const receivedBuffer = Buffer.from(data.hash);

  return expectedBuffer.length === receivedBuffer.length && timingSafeEqual(expectedBuffer, receivedBuffer);
}

export function normalizePayspotCallback(input: Record<string, unknown>): PayspotCallbackData {
  return {
    orderID: stringValue(input.orderID ?? input.orderId),
    shopID: optionalString(input.shopID ?? input.shopId),
    authNumber: optionalString(input.authNumber ?? input.authorizationNumber),
    amount: stringValue(input.amount),
    currency: stringValue(input.currency),
    transactionID: optionalString(input.transactionID ?? input.transactionId),
    result: stringValue(input.result),
    transactionDate: optionalString(input.transactionDate),
    paySpotOrderID: optionalString(input.paySpotOrderID ?? input.payspotOrderID ?? input.paySpotOrderId),
    rnd: optionalString(input.rnd),
    hash: stringValue(input.hash),
    maskedPan: optionalString(input.maskedPan),
    expiryDate: optionalString(input.expiryDate),
    cardBrand: optionalString(input.cardBrand),
    terminalID: optionalString(input.terminalID ?? input.terminalId),
  };
}

export function isPayspotPaymentSuccessful(data: PayspotCallbackData, paymentType: PayspotPaymentType) {
  return paymentType === "ips" ? data.result === "00" : data.result === "000" || data.result === "00";
}

export function formatPayspotAmount(value: number | string) {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0) throw new Error("Invalid Payspot amount.");
  return amount.toFixed(2);
}

function createPayspotHash(parts: string[]) {
  return createHash("sha512").update(parts.join("|"), "utf8").digest("base64");
}

function formatUtcDate(date: Date) {
  return date.toISOString().replace("T", " ").slice(0, 19);
}

function requireEnv(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} is not configured.`);
  return value;
}

function stringValue(value: unknown) {
  return String(value ?? "").trim();
}

function optionalString(value: unknown) {
  const normalized = stringValue(value);
  return normalized || undefined;
}
