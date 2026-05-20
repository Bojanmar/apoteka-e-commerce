import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const cookieName = "apotekar-admin";

function getAdminSecret() {
  return process.env.ADMIN_AUTH_SECRET || process.env.ADMIN_PASSWORD || "dev-admin-secret";
}

function sign(value: string) {
  return createHmac("sha256", getAdminSecret()).update(value).digest("hex");
}

function createToken() {
  const value = "admin";
  return `${value}.${sign(value)}`;
}

function isValidToken(token?: string) {
  if (!token) return false;
  const [value, signature] = token.split(".");
  if (!value || !signature) return false;

  const expected = sign(value);
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  return signatureBuffer.length === expectedBuffer.length && timingSafeEqual(signatureBuffer, expectedBuffer);
}

export async function isAdminAuthenticated() {
  const store = await cookies();
  return isValidToken(store.get(cookieName)?.value);
}

export async function requireAdmin() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }
}

export async function setAdminSession() {
  const store = await cookies();
  store.set(cookieName, createToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 8,
    path: "/",
  });
}

export async function clearAdminSession() {
  const store = await cookies();
  store.delete(cookieName);
}

export function isPasswordValid(password: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return password === "admin";
  return password === expected;
}
