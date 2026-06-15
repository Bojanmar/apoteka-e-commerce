import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";
import { AdminSyncButton } from "@/components/admin-sync-button";
import { getPhabisStatus } from "@/lib/phabis";
import { getPhabisSyncState, markStalePhabisSyncsFailed } from "@/lib/phabis-sync";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";
const syncLogsPageSize = 5;

type AdminSyncSearchParams = Promise<{
  page?: string;
}>;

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

async function getSyncLogs(page: number) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return { logs: [] as SyncLogRow[], total: 0 };

  await markStalePhabisSyncsFailed();

  const from = (page - 1) * syncLogsPageSize;
  const to = from + syncLogsPageSize - 1;
  const { data, error, count } = await supabase
    .from("sync_logs")
    .select("*", { count: "exact" })
    .order("started_at", { ascending: false })
    .range(from, to);
  if (error) {
    console.error("Failed to load sync logs", error);
    return { logs: [] as SyncLogRow[], total: 0 };
  }

  return { logs: (data ?? []) as SyncLogRow[], total: count ?? 0 };
}

export default async function AdminSyncPage({ searchParams }: { searchParams: AdminSyncSearchParams }) {
  const params = await searchParams;
  const page = Math.max(Number(params.page ?? 1) || 1, 1);
  const [{ logs, total }, syncState] = await Promise.all([getSyncLogs(page), getPhabisSyncState().catch(() => null)]);
  const totalPages = Math.max(Math.ceil(total / syncLogsPageSize), 1);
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
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[#6D665B]">
            Ručni sync možete pokrenuti u svakom trenutku. Phabis je podrazumevani izvor cene. Ručna webshop cena ostaje
            aktivna samo dok je uključeno pravilo za override; kada ga isključite, webshop odmah ponovo koristi Phabis cenu.
          </p>
        </div>
        <AdminSyncButton disabled={!canSync} />
      </div>

      <div className="mt-8 grid gap-3 border border-[#D7C9B7] bg-[#FDFCF8] p-5 text-sm leading-7 text-[#6D665B] md:grid-cols-2 lg:grid-cols-5">
        <p>Supabase: <strong className="text-[#1F2A44]">{isSupabaseConfigured() ? "povezan" : "nije povezan"}</strong></p>
        <p>Phabis kredencijali: <strong className="text-[#1F2A44]">{phabisStatus.hasUsername && phabisStatus.hasPassword && phabisStatus.hasToken ? "postavljeni" : "nedostaju"}</strong></p>
        <p>Apoteka ID: <strong className="text-[#1F2A44]">{phabisStatus.hasPharmacyId ? "postavljen" : "nije postavljen"}</strong></p>
        <p>Rx import: <strong className="text-[#1F2A44]">{phabisStatus.includeRx ? "ukljucen" : "iskljucen"}</strong></p>
        <p>Neaktivni import: <strong className="text-[#1F2A44]">{phabisStatus.importInactive ? "ukljucen" : "iskljucen"}</strong></p>
      </div>

      <div className="mt-4 grid gap-3 border border-[#ECE6DD] bg-[#FDFCF8] p-5 text-sm leading-7 text-[#6D665B] md:grid-cols-3">
        <p>Batch offset: <strong className="text-[#1F2A44]">{syncState?.cursor_offset ?? 0}</strong></p>
        <p>Batch size: <strong className="text-[#1F2A44]">{syncState?.batch_size ?? 5000}</strong></p>
        <p>Status ciklusa: <strong className="text-[#1F2A44]">{syncState?.is_complete === false ? "u toku" : "spreman od pocetka"}</strong></p>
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

      {totalPages > 1 ? (
        <nav className="mt-5 flex items-center justify-end gap-2 text-[10px] uppercase tracking-[0.18em]" aria-label="Paginacija sync logova">
          <Link
            href={page <= 2 ? "/admin/sync" : `/admin/sync?page=${page - 1}`}
            aria-disabled={page <= 1}
            className={`grid h-10 place-items-center border border-[#ECE6DD] px-4 ${page <= 1 ? "pointer-events-none opacity-40" : "text-[#1F2A44]"}`}
          >
            Prethodna
          </Link>
          <span className="grid h-10 place-items-center px-3 text-[#6D665B]">
            {page} / {totalPages}
          </span>
          <Link
            href={`/admin/sync?page=${Math.min(page + 1, totalPages)}`}
            aria-disabled={page >= totalPages}
            className={`grid h-10 place-items-center border border-[#ECE6DD] px-4 ${page >= totalPages ? "pointer-events-none opacity-40" : "text-[#1F2A44]"}`}
          >
            Sledeca
          </Link>
        </nav>
      ) : null}
    </AdminShell>
  );
}
