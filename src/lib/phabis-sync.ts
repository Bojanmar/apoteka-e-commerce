import { syncPhabisCatalog } from "@/lib/phabis";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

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

export async function runPhabisSync(): Promise<RunPhabisSyncResult> {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    throw new Error("Supabase admin nije konfigurisan.");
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
    const result = await syncPhabisCatalog();
    const finishedAt = new Date().toISOString();
    const status = result.failedCount > 0 || result.warnings.length > 0 ? "partial_success" : "success";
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
    const message = error instanceof Error ? error.message : String(error);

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
