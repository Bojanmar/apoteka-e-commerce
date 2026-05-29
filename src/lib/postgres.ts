import postgres, { type Sql } from "postgres";

let cachedSql: Sql | null = null;

export function getPostgresUrl() {
  return (process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL || process.env.POSTGRES_URL_NON_POOLING || "").trim();
}

export function getPostgresStatus() {
  const url = getPostgresUrl();
  let host: string | null = null;

  try {
    host = url ? new URL(url).host : null;
  } catch {
    host = null;
  }

  return {
    hasUrl: Boolean(url),
    host,
  };
}

export function getPostgresClient() {
  const url = getPostgresUrl();
  if (!url) return null;
  if (cachedSql) return cachedSql;

  cachedSql = postgres(url, {
    max: 1,
    connect_timeout: 5,
    idle_timeout: 20,
    prepare: false,
    ssl: "require",
  });

  return cachedSql;
}
