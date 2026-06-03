import { getPostgresClient } from "@/lib/postgres";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export const CATALOG_SOURCES = ["phabis", "wordpress"] as const;

export type CatalogSource = (typeof CATALOG_SOURCES)[number];

const SETTINGS_KEY = "catalog";
const DEFAULT_SOURCE: CatalogSource = "phabis";

export type CatalogSettings = {
  activeSource: CatalogSource;
  updatedAt: string | null;
};

function normalizeCatalogSource(value: unknown): CatalogSource {
  return value === "wordpress" ? "wordpress" : "phabis";
}

export async function ensureCatalogSettingsTable() {
  const sql = getPostgresClient();
  if (!sql) return;

  await sql`
    create table if not exists catalog_settings (
      key text primary key,
      active_source text not null default 'phabis',
      updated_at timestamptz not null default now(),
      constraint catalog_settings_active_source_allowed check (active_source in ('phabis', 'wordpress'))
    )
  `;
}

export async function getCatalogSettings(): Promise<CatalogSettings> {
  const sql = getPostgresClient();

  if (sql) {
    await ensureCatalogSettingsTable();
    const rows = await sql<{ active_source: string; updated_at: string | null }[]>`
      insert into catalog_settings (key, active_source)
      values (${SETTINGS_KEY}, ${DEFAULT_SOURCE})
      on conflict (key) do nothing
      returning active_source, updated_at
    `;

    const row = rows[0] ?? (await sql<{ active_source: string; updated_at: string | null }[]>`
      select active_source, updated_at
      from catalog_settings
      where key = ${SETTINGS_KEY}
      limit 1
    `)[0];

    return {
      activeSource: normalizeCatalogSource(row?.active_source),
      updatedAt: row?.updated_at ?? null,
    };
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return { activeSource: DEFAULT_SOURCE, updatedAt: null };
  }

  const { data } = await supabase
    .from("catalog_settings")
    .select("active_source, updated_at")
    .eq("key", SETTINGS_KEY)
    .maybeSingle();

  return {
    activeSource: normalizeCatalogSource(data?.active_source),
    updatedAt: data?.updated_at ?? null,
  };
}

export async function getActiveCatalogSource() {
  return (await getCatalogSettings()).activeSource;
}

export async function setActiveCatalogSource(source: CatalogSource) {
  const activeSource = normalizeCatalogSource(source);
  const sql = getPostgresClient();

  if (sql) {
    await ensureCatalogSettingsTable();
    await sql`
      insert into catalog_settings (key, active_source, updated_at)
      values (${SETTINGS_KEY}, ${activeSource}, now())
      on conflict (key) do update set
        active_source = excluded.active_source,
        updated_at = now()
    `;
    return;
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) throw new Error("Supabase admin nije konfigurisan.");

  const { error } = await supabase.from("catalog_settings").upsert({
    key: SETTINGS_KEY,
    active_source: activeSource,
    updated_at: new Date().toISOString(),
  });

  if (error) throw error;
}
