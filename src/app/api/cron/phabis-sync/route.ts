import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");

  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return Response.json({ ok: false, error: "Supabase is not configured" }, { status: 500 });
  }

  const startedAt = new Date().toISOString();
  await supabase.from("sync_logs").insert({
    source: "phabis",
    status: "skipped",
    started_at: startedAt,
    finished_at: new Date().toISOString(),
    error_message: "Phabis connector is not implemented yet. Waiting for API documentation and credentials.",
  });

  return Response.json({ ok: true, status: "skipped", startedAt });
}
