import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cachedClient: SupabaseClient | null = null;

export function getSupabaseUrl() {
  return normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "");
}

export function getSupabaseAdminKey() {
  return (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
}

export function getSupabaseAdminStatus() {
  const url = getSupabaseUrl();
  const key = getSupabaseAdminKey();
  let host: string | null = null;

  try {
    host = url ? new URL(url).host : null;
  } catch {
    host = null;
  }

  return {
    hasUrl: Boolean(url),
    host,
    hasAdminKey: Boolean(key),
    keySource: process.env.SUPABASE_SECRET_KEY?.trim()
      ? "SUPABASE_SECRET_KEY"
      : process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
        ? "SUPABASE_SERVICE_ROLE_KEY"
        : null,
  };
}

export function isSupabaseConfigured() {
  return Boolean(getSupabaseUrl() && getSupabaseAdminKey());
}

export function getSupabaseAdmin() {
  if (!isSupabaseConfigured()) return null;
  if (cachedClient) return cachedClient;

  cachedClient = createClient(
    getSupabaseUrl()!,
    getSupabaseAdminKey(),
    {
      auth: {
        persistSession: false,
      },
    }
  );

  return cachedClient;
}

function normalizeSupabaseUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";

  try {
    const url = new URL(trimmed);
    url.pathname = url.pathname.replace(/\/rest\/v1\/?$/i, "").replace(/\/+$/, "");
    url.search = "";
    url.hash = "";
    return url.toString().replace(/\/$/, "");
  } catch {
    return trimmed;
  }
}
