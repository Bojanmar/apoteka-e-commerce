import { revalidateTag } from "next/cache";
import { runPhabisCommerceSync } from "@/lib/phabis-sync";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 300;

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");

  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await runPhabisCommerceSync();
  if (result.ok && result.updatedCount > 0) revalidateTag("catalog", { expire: 0 });

  return Response.json(result, { status: result.ok ? 200 : 500 });
}

export async function POST(request: Request) {
  return GET(request);
}
