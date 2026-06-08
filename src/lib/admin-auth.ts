import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const cookieName = process.env.NODE_ENV === "production" ? "__Host-apotekar-admin" : "apotekar-admin";
const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const maxLoginAttempts = 5;
const loginWindowMs = 15 * 60 * 1000;
const sessionDurationSeconds = 60 * 60 * 8;

function getAdminSecret() {
  return process.env.ADMIN_AUTH_SECRET || process.env.ADMIN_PASSWORD || "";
}

function isAdminAuthConfigured() {
  return Boolean(process.env.ADMIN_AUTH_SECRET?.trim() && process.env.ADMIN_PASSWORD?.trim());
}

function sign(value: string) {
  return createHmac("sha256", getAdminSecret()).update(value).digest("hex");
}

function createToken() {
  const value = `admin:${Math.floor(Date.now() / 1000)}`;
  return `${value}.${sign(value)}`;
}

function isValidToken(token?: string) {
  if (!isAdminAuthConfigured()) return false;
  if (!token) return false;
  const [value, signature] = token.split(".");
  if (!value || !signature) return false;
  const [role, issuedAtValue] = value.split(":");
  const issuedAt = Number(issuedAtValue);
  const now = Math.floor(Date.now() / 1000);
  if (role !== "admin" || !Number.isFinite(issuedAt) || issuedAt > now + 60 || now - issuedAt > sessionDurationSeconds) {
    return false;
  }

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
  if (!isAdminAuthConfigured()) {
    throw new Error("Admin auth is not configured.");
  }

  const store = await cookies();
  store.set(cookieName, createToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: sessionDurationSeconds,
    path: "/",
  });
}

export async function clearAdminSession() {
  const store = await cookies();
  store.delete(cookieName);
}

export function isPasswordValid(password: string) {
  if (!isAdminAuthConfigured()) return false;

  const receivedBuffer = Buffer.from(password);
  const expectedBuffer = Buffer.from(process.env.ADMIN_PASSWORD ?? "");
  return receivedBuffer.length === expectedBuffer.length && timingSafeEqual(receivedBuffer, expectedBuffer);
}

export function isAdminLoginLocked(identifier: string) {
  const now = Date.now();
  const attempt = loginAttempts.get(identifier);

  if (!attempt || attempt.resetAt <= now) {
    loginAttempts.delete(identifier);
    return false;
  }

  return attempt.count >= maxLoginAttempts;
}

export function recordAdminLoginFailure(identifier: string) {
  const now = Date.now();
  const current = loginAttempts.get(identifier);

  if (!current || current.resetAt <= now) {
    loginAttempts.set(identifier, { count: 1, resetAt: now + loginWindowMs });
    return;
  }

  loginAttempts.set(identifier, { ...current, count: current.count + 1 });
}

export function clearAdminLoginFailures(identifier: string) {
  loginAttempts.delete(identifier);
}
