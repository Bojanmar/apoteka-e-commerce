import {
  getCronBatchSize,
  getManualBatchSize,
  syncPhabisCatalog,
  syncPhabisCommerceData,
  type PhabisSyncOptions,
} from "@/lib/phabis";
import { getPostgresClient } from "@/lib/postgres";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

const STALE_SYNC_MINUTES = 6;
const SYNC_STATE_KEY = "phabis";

export type RunPhabisSyncResult = {
  ok: boolean;
  status: "success" | "partial_success" | "failed";
  startedAt: string;
  finishedAt: string;
  importedCount: number;
  updatedCount: number;
  failedCount: number;
  message: string | null;
  batchOffset?: number;
  batchSize?: number;
  nextOffset?: number;
  isComplete?: boolean;
};

export type PhabisSyncState = {
  key: string;
  cursor_offset: number;
  batch_size: number;
  is_complete: boolean;
  updated_at: string;
};

async function ensurePhabisSyncStateTable() {
  const sql = getPostgresClient();
  if (!sql) {
    throw new Error("Postgres nije konfigurisan za batch sync state.");
  }

  await sql`
    create table if not exists phabis_sync_state (
      key text primary key,
      cursor_offset integer not null default 0,
      batch_size integer not null default 5000,
      is_complete boolean not null default true,
      updated_at timestamptz not null default now()
    )
  `;
}

export async function getPhabisSyncState() {
  const sql = getPostgresClient();
  if (!sql) return null;

  await ensurePhabisSyncStateTable();

  const rows = await sql<PhabisSyncState[]>`
    insert into phabis_sync_state (key, cursor_offset, batch_size, is_complete)
    values (${SYNC_STATE_KEY}, 0, 5000, true)
    on conflict (key) do nothing
    returning key, cursor_offset, batch_size, is_complete, updated_at
  `;

  if (rows[0]) return rows[0];

  const existing = await sql<PhabisSyncState[]>`
    select key, cursor_offset, batch_size, is_complete, updated_at
    from phabis_sync_state
    where key = ${SYNC_STATE_KEY}
    limit 1
  `;

  return existing[0] ?? null;
}

async function updatePhabisSyncState({
  cursorOffset,
  batchSize,
  isComplete,
}: {
  cursorOffset: number;
  batchSize: number;
  isComplete: boolean;
}) {
  const sql = getPostgresClient();
  if (!sql) return;

  await ensurePhabisSyncStateTable();
  await sql`
    insert into phabis_sync_state (key, cursor_offset, batch_size, is_complete, updated_at)
    values (${SYNC_STATE_KEY}, ${cursorOffset}, ${batchSize}, ${isComplete}, now())
    on conflict (key) do update set
      cursor_offset = excluded.cursor_offset,
      batch_size = excluded.batch_size,
      is_complete = excluded.is_complete,
      updated_at = now()
  `;
}

export async function markStalePhabisSyncsFailed() {
  const supabase = getSupabaseAdmin();
  if (!supabase) return;

  const staleBefore = new Date(Date.now() - STALE_SYNC_MINUTES * 60 * 1000).toISOString();
  await supabase
    .from("sync_logs")
    .update({
      status: "failed",
      finished_at: new Date().toISOString(),
      failed_count: 1,
      error_message: `Sync je prekinut ili istekao posle ${STALE_SYNC_MINUTES} minuta.`,
    })
    .eq("source", "phabis")
    .eq("status", "started")
    .lt("started_at", staleBefore);
}

function formatSyncError(error: unknown) {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  if (error && typeof error === "object") {
    const record = error as Record<string, unknown>;
    const parts = [record.message, record.details, record.hint, record.code]
      .map((part) => (typeof part === "string" ? part : null))
      .filter(Boolean);

    if (parts.length) return parts.join(" | ");

    try {
      return JSON.stringify(record);
    } catch {
      return "Nepoznata greska u sync procesu.";
    }
  }

  return String(error);
}

export async function runPhabisSync(options: PhabisSyncOptions = {}): Promise<RunPhabisSyncResult> {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    throw new Error("Supabase admin nije konfigurisan.");
  }

  const staleBefore = new Date(Date.now() - STALE_SYNC_MINUTES * 60 * 1000).toISOString();
  await markStalePhabisSyncsFailed();

  const { data: runningSync, error: runningSyncError } = await supabase
    .from("sync_logs")
    .select("started_at")
    .eq("source", "phabis")
    .eq("status", "started")
    .gte("started_at", staleBefore)
    .order("started_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (runningSyncError) {
    throw new Error(`Ne mogu da proverim aktivan sync: ${runningSyncError.message}`);
  }

  if (runningSync) {
    const startedAt = String(runningSync.started_at);
    return {
      ok: false,
      status: "failed",
      startedAt,
      finishedAt: new Date().toISOString(),
      importedCount: 0,
      updatedCount: 0,
      failedCount: 0,
      message: "Sync je vec pokrenut. Sacekajte da trenutni pokusaj zavrsi ili istekne.",
    };
  }

  const startedAt = new Date().toISOString();
  const { data: log, error: logError } = await supabase
    .from("sync_logs")
    .insert({
      source: "phabis",
      status: "started",
      started_at: startedAt,
    })
    .select("id")
    .single();

  if (logError || !log) {
    throw new Error(`Ne mogu da upisem sync log: ${logError?.message ?? "unknown error"}`);
  }

  try {
    const shouldUseBatch = options.source === "cron" || options.source === "manual" || typeof options.batchSize === "number";
    let syncOptions = options;

    if (shouldUseBatch) {
      const state = await getPhabisSyncState();
      const batchSize = Math.min(
        Math.max(
          Math.floor(options.batchSize ?? (options.source === "manual" ? getManualBatchSize() : getCronBatchSize())),
          1
        ),
        10000
      );
      const batchOffset = Math.max(Math.floor(options.batchOffset ?? (state?.is_complete ? 0 : state?.cursor_offset ?? 0)), 0);
      syncOptions = {
        ...options,
        batchOffset,
        batchSize,
      };
    }

    const result = await syncPhabisCatalog(syncOptions);
    const finishedAt = new Date().toISOString();
    const status = result.failedCount > 0 ? "partial_success" : "success";
    const message = result.warnings.length ? result.warnings.join(" ") : null;

    if (shouldUseBatch && typeof result.nextOffset === "number" && typeof result.batchSize === "number") {
      await updatePhabisSyncState({
        cursorOffset: result.isComplete ? 0 : result.nextOffset,
        batchSize: result.batchSize,
        isComplete: Boolean(result.isComplete),
      });
    }

    await supabase
      .from("sync_logs")
      .update({
        status,
        finished_at: finishedAt,
        imported_count: result.importedCount,
        updated_count: result.updatedCount,
        failed_count: result.failedCount,
        error_message: message,
      })
      .eq("id", log.id);

    return {
      ok: true,
      status,
      startedAt,
      finishedAt,
      importedCount: result.importedCount,
      updatedCount: result.updatedCount,
      failedCount: result.failedCount,
      message,
      batchOffset: result.batchOffset,
      batchSize: result.batchSize,
      nextOffset: result.nextOffset,
      isComplete: result.isComplete,
    };
  } catch (error) {
    const finishedAt = new Date().toISOString();
    const message = formatSyncError(error);

    await supabase
      .from("sync_logs")
      .update({
        status: "failed",
        finished_at: finishedAt,
        failed_count: 1,
        error_message: message,
      })
      .eq("id", log.id);

    return {
      ok: false,
      status: "failed",
      startedAt,
      finishedAt,
      importedCount: 0,
      updatedCount: 0,
      failedCount: 1,
      message,
    };
  }
}

export async function runPhabisCommerceSync(): Promise<RunPhabisSyncResult> {
  const supabase = getSupabaseAdmin();
  if (!supabase) throw new Error("Supabase admin nije konfigurisan.");

  const startedAt = new Date().toISOString();
  const { data: log, error: logError } = await supabase
    .from("sync_logs")
    .insert({
      source: "phabis-commerce",
      status: "started",
      started_at: startedAt,
    })
    .select("id")
    .single();

  if (logError || !log) {
    throw new Error(`Ne mogu da upisem commerce sync log: ${logError?.message ?? "unknown error"}`);
  }

  try {
    const result = await syncPhabisCommerceData();
    const finishedAt = new Date().toISOString();
    const status = result.failedCount > 0 ? "partial_success" : "success";
    const message = result.warnings.length ? result.warnings.join(" ") : null;

    await supabase
      .from("sync_logs")
      .update({
        status,
        finished_at: finishedAt,
        imported_count: result.scannedCount,
        updated_count: result.updatedCount,
        failed_count: result.failedCount,
        error_message: message,
      })
      .eq("id", log.id);

    return {
      ok: true,
      status,
      startedAt,
      finishedAt,
      importedCount: result.scannedCount,
      updatedCount: result.updatedCount,
      failedCount: result.failedCount,
      message,
    };
  } catch (error) {
    const finishedAt = new Date().toISOString();
    const message = formatSyncError(error);

    await supabase
      .from("sync_logs")
      .update({
        status: "failed",
        finished_at: finishedAt,
        failed_count: 1,
        error_message: message,
      })
      .eq("id", log.id);

    return {
      ok: false,
      status: "failed",
      startedAt,
      finishedAt,
      importedCount: 0,
      updatedCount: 0,
      failedCount: 1,
      message,
    };
  }
}
