import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import postgres from "postgres";

const source = process.argv[2] === "phabis" ? "phabis" : "wordpress";

loadEnvFile(".env.local");

if (!process.env.POSTGRES_URL) {
  console.error("Missing POSTGRES_URL in .env.local.");
  process.exit(1);
}

const sql = postgres(process.env.POSTGRES_URL, { ssl: "require", max: 1, prepare: false });

try {
  await sql`
    create table if not exists catalog_settings (
      key text primary key,
      active_source text not null default 'phabis',
      updated_at timestamptz not null default now(),
      constraint catalog_settings_active_source_allowed check (active_source in ('phabis', 'wordpress'))
    )
  `;
  await sql`
    insert into catalog_settings (key, active_source, updated_at)
    values ('catalog', ${source}, now())
    on conflict (key) do update set
      active_source = excluded.active_source,
      updated_at = now()
  `;
  console.log(`Active catalog source set to: ${source}`);
} finally {
  await sql.end({ timeout: 5 });
}

function loadEnvFile(fileName) {
  const envPath = path.resolve(process.cwd(), fileName);
  if (!fs.existsSync(envPath)) return;

  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separator = trimmed.indexOf("=");
    if (separator === -1) continue;

    const key = trimmed.slice(0, separator).trim();
    let value = trimmed.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}
