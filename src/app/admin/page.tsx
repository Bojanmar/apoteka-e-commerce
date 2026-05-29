import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";
import { getPostgresClient } from "@/lib/postgres";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

async function getDashboardStats() {
  const sql = getPostgresClient();
  const supabase = getSupabaseAdmin();

  if (sql) {
    try {
      const [stats] = await sql<
        {
          products_count: string | number;
          hidden_count: string | number;
          featured_count: string | number;
          orders_count: string | number;
          last_sync_status: string | null;
          last_sync_started_at: string | null;
        }[]
      >`
        select
          (select count(*)::int from products where phabis_id is not null and is_active = true) as products_count,
          (select count(*)::int from product_ecommerce_metadata where is_hidden = true) as hidden_count,
          (select count(*)::int from product_ecommerce_metadata where is_featured = true) as featured_count,
          (select count(*)::int from orders) as orders_count,
          (select status from sync_logs order by started_at desc limit 1) as last_sync_status,
          (select started_at from sync_logs order by started_at desc limit 1) as last_sync_started_at
      `;

      return {
        productsCount: Number(stats?.products_count ?? 0),
        hiddenCount: Number(stats?.hidden_count ?? 0),
        featuredCount: Number(stats?.featured_count ?? 0),
        ordersCount: Number(stats?.orders_count ?? 0),
        lastSync:
          stats?.last_sync_status && stats.last_sync_started_at
            ? `${stats.last_sync_status} / ${new Date(stats.last_sync_started_at).toLocaleString("sr-RS")}`
            : null,
      };
    } catch (error) {
      console.error("Admin dashboard Postgres stats failed, falling back to Supabase", error);
    }
  }

  if (!supabase) {
    return {
      productsCount: 0,
      hiddenCount: 0,
      featuredCount: 0,
      ordersCount: 0,
      lastSync: null as string | null,
    };
  }

  const [{ count: productsCount }, { count: hiddenCount }, { count: featuredCount }, { count: ordersCount }, { data: lastSync }] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }).not("phabis_id", "is", null).eq("is_active", true),
    supabase.from("product_ecommerce_metadata").select("*", { count: "exact", head: true }).eq("is_hidden", true),
    supabase.from("product_ecommerce_metadata").select("*", { count: "exact", head: true }).eq("is_featured", true),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase.from("sync_logs").select("status, started_at").order("started_at", { ascending: false }).limit(1).maybeSingle(),
  ]);

  return {
    productsCount: productsCount ?? 0,
    hiddenCount: hiddenCount ?? 0,
    featuredCount: featuredCount ?? 0,
    ordersCount: ordersCount ?? 0,
    lastSync: lastSync ? `${lastSync.status} / ${new Date(lastSync.started_at).toLocaleString("sr-RS")}` : null,
  };
}

export default async function AdminPage() {
  const stats = await getDashboardStats();

  return (
    <AdminShell>
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6F8F72]">Phase 1</p>
        <h2 className="mt-3 text-4xl font-light tracking-[-0.05em]">Ecommerce admin priprema.</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#6D665B]">
          Admin je spreman za Supabase bazu i kasniji Phabis sync. Dok env varijable nisu povezane, koristi se fallback na postojeće mock proizvode.
        </p>
      </div>

      {!isSupabaseConfigured() ? (
        <div className="mt-8 border border-[#D7C9B7] bg-[#FDFCF8] p-5 text-sm leading-7 text-[#6D665B]">
          <strong className="text-[#1F2A44]">Supabase nije povezan.</strong> Dodaj `NEXT_PUBLIC_SUPABASE_URL`,
          `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD` i `ADMIN_AUTH_SECRET` u Vercel environment variables, pa izvrši
          `supabase/schema.sql` u Supabase SQL editoru.
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        <StatCard label="Proizvodi" value={stats.productsCount} />
        <StatCard label="Featured" value={stats.featuredCount} />
        <StatCard label="Sakriveni" value={stats.hiddenCount} />
        <StatCard label="Porudžbine" value={stats.ordersCount} />
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <AdminLink href="/admin/products" title="Products admin" text="Metadata, SEO, featured, hidden i akcijske cene." />
        <AdminLink href="/admin/orders" title="Orders admin" text="Pregled i status porudžbina kada checkout počne da upisuje bazu." />
        <AdminLink href="/admin/sync" title="Sync admin" text={stats.lastSync ? `Poslednji sync: ${stats.lastSync}` : "Spremno za Phabis logs i manual sync."} />
      </div>
    </AdminShell>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="border border-[#ECE6DD] bg-[#FDFCF8] p-5">
      <p className="text-[10px] uppercase tracking-[0.22em] text-[#6F8F72]">{label}</p>
      <p className="mt-3 text-3xl font-light text-[#1F2A44]">{value}</p>
    </div>
  );
}

function AdminLink({ href, title, text }: { href: string; title: string; text: string }) {
  return (
    <Link href={href} className="block border border-[#ECE6DD] bg-[#FDFCF8] p-5 transition hover:border-[#6F8F72]">
      <h3 className="text-lg font-light text-[#1F2A44]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#6D665B]">{text}</p>
    </Link>
  );
}
