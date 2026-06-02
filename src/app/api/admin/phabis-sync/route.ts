import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getManualSyncLimit } from "@/lib/phabis";
import { runPhabisSync } from "@/lib/phabis-sync";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 300;

export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await runPhabisSync({ source: "manual", maxProducts: getManualSyncLimit() });
  const status = result.ok ? 200 : 500;

  return Response.json(result, { status });
}
