import { getCronSyncLimit, syncPhabisCatalog, type PhabisSyncOptions } from "@/lib/phabis";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

const STALE_SYNC_MINUTES = 6;

export type RunPhabisSyncResult = {
  ok: boolean;
  status: "success" | "partial_success" | "failed";
  startedAt: string;
  finishedAt: string;
  importedCount: number;
  updatedCount: number;
  failedCount: number;
  message: string | null;
};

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
    const syncOptions = options.source === "cron" && !options.maxProducts
      ? { ...options, maxProducts: getCronSyncLimit() }
      : options;
    const result = await syncPhabisCatalog(syncOptions);
    const finishedAt = new Date().toISOString();
    const status = result.failedCount > 0 ? "partial_success" : "success";
    const message = result.warnings.length ? result.warnings.join(" ") : null;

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
