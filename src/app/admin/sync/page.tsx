import { triggerPhabisSync } from "@/app/admin/actions";
import { AdminShell } from "@/components/admin-shell";
import { getPhabisStatus } from "@/lib/phabis";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

type SyncLogRow = {
  id: string;
  source: string;
  status: string;
  started_at: string;
  finished_at: string | null;
  imported_count: number;
  updated_count: number;
  failed_count: number;
  error_message: string | null;
};

async function getSyncLogs() {
  const supabase = getSupabaseAdmin();
  if (!supabase) return [] as SyncLogRow[];

  const { data, error } = await supabase.from("sync_logs").select("*").order("started_at", { ascending: false }).limit(50);
  if (error) {
    console.error("Failed to load sync logs", error);
    return [];
  }

  return (data ?? []) as SyncLogRow[];
}

export default async function AdminSyncPage() {
  const logs = await getSyncLogs();
  const phabisStatus = getPhabisStatus();
  const canSync =
    isSupabaseConfigured() &&
    phabisStatus.hasUsername &&
    phabisStatus.hasPassword &&
    phabisStatus.hasToken;

  return (
    <AdminShell>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6F8F72]">Sync admin</p>
          <h2 className="mt-3 text-4xl font-light tracking-[-0.05em]">Phabis sync.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#6D665B]">
            Sinhronizuje artikle, cene, lager, barkodove i aktivne liflete iz Phabis dataApi servisa.
          </p>
        </div>
        <form action={triggerPhabisSync}>
          <button
            disabled={!canSync}
            className="h-11 border border-[#D7C9B7] px-5 text-[11px] uppercase tracking-[0.18em] text-[#1F2A44] transition hover:bg-[#EEF1E8] disabled:text-[#6D665B] disabled:opacity-60"
          >
            Sync now
          </button>
        </form>
      </div>

      <div className="mt-8 grid gap-3 border border-[#D7C9B7] bg-[#FDFCF8] p-5 text-sm leading-7 text-[#6D665B] md:grid-cols-2 lg:grid-cols-4">
        <p>Supabase: <strong className="text-[#1F2A44]">{isSupabaseConfigured() ? "povezan" : "nije povezan"}</strong></p>
        <p>Phabis kredencijali: <strong className="text-[#1F2A44]">{phabisStatus.hasUsername && phabisStatus.hasPassword && phabisStatus.hasToken ? "postavljeni" : "nedostaju"}</strong></p>
        <p>Apoteka ID: <strong className="text-[#1F2A44]">{phabisStatus.hasPharmacyId ? "postavljen" : "nije postavljen"}</strong></p>
        <p>Rx import: <strong className="text-[#1F2A44]">{phabisStatus.includeRx ? "ukljucen" : "iskljucen"}</strong></p>
      </div>

      <div className="mt-8 overflow-x-auto border border-[#ECE6DD] bg-[#FDFCF8]">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="border-b border-[#ECE6DD] text-[10px] uppercase tracking-[0.2em] text-[#6F8F72]">
            <tr>
              <th className="px-4 py-4">Source</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">Started</th>
              <th className="px-4 py-4">Imported</th>
              <th className="px-4 py-4">Updated</th>
              <th className="px-4 py-4">Failed</th>
              <th className="px-4 py-4">Error</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECE6DD]">
            {logs.map((log) => (
              <tr key={log.id}>
                <td className="px-4 py-4">{log.source}</td>
                <td className="px-4 py-4">{log.status}</td>
                <td className="px-4 py-4 text-xs text-[#6D665B]">{new Date(log.started_at).toLocaleString("sr-RS")}</td>
                <td className="px-4 py-4">{log.imported_count}</td>
                <td className="px-4 py-4">{log.updated_count}</td>
                <td className="px-4 py-4">{log.failed_count}</td>
                <td className="px-4 py-4 text-xs text-[#6D665B]">{log.error_message ?? "-"}</td>
              </tr>
            ))}
            {!logs.length ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-sm text-[#6D665B]">Nema sync logova.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
