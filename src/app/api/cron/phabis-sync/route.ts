import { revalidateTag } from "next/cache";
import { runPhabisCommerceSync, runPhabisSync } from "@/lib/phabis-sync";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 300;

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");

  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const commerceResult = await runPhabisCommerceSync();
  const result = await runPhabisSync({ source: "cron" });
  const ok = commerceResult.ok && result.ok;
  if (commerceResult.updatedCount > 0 || result.ok) revalidateTag("catalog", { expire: 0 });
  const status = ok ? 200 : 500;

  return Response.json({ ...result, ok, commerce: commerceResult }, { status });
}

export async function POST(request: Request) {
  return GET(request);
}
