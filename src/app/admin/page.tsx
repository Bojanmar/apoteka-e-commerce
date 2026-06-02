import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";
import { getPostgresClient } from "@/lib/postgres";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

type DashboardStats = {
  productsCount: number;
  inactiveSkippedCount: number;
  noPriceCount: number;
  visibleWebshopCount: number;
  ordersCount: number;
  lastSync: string | null;
};

function parseSkippedInactive(value: string | null | undefined) {
  const match = (value ?? "").match(/Preskoceno neaktivnih ili iskljucenih Phabis artikala: ([0-9]+)/);
  return match ? Number(match[1]) : 0;
}

async function getDashboardStats(): Promise<DashboardStats> {
  const sql = getPostgresClient();
  const supabase = getSupabaseAdmin();

  if (sql) {
    try {
      const [stats] = await sql<
        {
          products_count: string | number;
          inactive_skipped_count: string | number | null;
          no_price_count: string | number;
          visible_webshop_count: string | number;
          orders_count: string | number;
          last_sync_status: string | null;
          last_sync_started_at: string | null;
        }[]
      >`
        select
          (select count(*)::int from products where phabis_id is not null) as products_count,
          (
            select nullif(substring(coalesce(error_message, '') from 'Preskoceno neaktivnih ili iskljucenih Phabis artikala: ([0-9]+)'), '')::int
            from sync_logs
            where source = 'phabis'
            order by started_at desc
            limit 1
          ) as inactive_skipped_count,
          (select count(*)::int from products where phabis_id is not null and is_active = true and price <= 0) as no_price_count,
          (
            select count(*)::int
            from products p
            left join product_ecommerce_metadata m on m.product_id = p.id
            where p.phabis_id is not null and p.is_active = true and p.phabis_article_type_code = 2858 and m.is_hidden = false
          ) as visible_webshop_count,
          (select count(*)::int from orders) as orders_count,
          (select status from sync_logs order by started_at desc limit 1) as last_sync_status,
          (select started_at from sync_logs order by started_at desc limit 1) as last_sync_started_at
      `;

      return {
        productsCount: Number(stats?.products_count ?? 0),
        inactiveSkippedCount: Number(stats?.inactive_skipped_count ?? 0),
        noPriceCount: Number(stats?.no_price_count ?? 0),
        visibleWebshopCount: Number(stats?.visible_webshop_count ?? 0),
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
      inactiveSkippedCount: 0,
      noPriceCount: 0,
      visibleWebshopCount: 0,
      ordersCount: 0,
      lastSync: null,
    };
  }

  const [
    { count: productsCount },
    { count: noPriceCount },
    { count: ordersCount },
    { data: visibleRows },
    { data: lastSync },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }).not("phabis_id", "is", null),
    supabase.from("products").select("*", { count: "exact", head: true }).not("phabis_id", "is", null).eq("is_active", true).lte("price", 0),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase
      .from("products")
      .select("id, phabis_article_type_code, product_ecommerce_metadata!left(is_hidden)")
      .not("phabis_id", "is", null)
      .eq("is_active", true)
      .eq("phabis_article_type_code", 2858)
      .limit(5000),
    supabase.from("sync_logs").select("status, started_at, error_message").order("started_at", { ascending: false }).limit(1).maybeSingle(),
  ]);

  return {
    productsCount: productsCount ?? 0,
    inactiveSkippedCount: parseSkippedInactive(lastSync?.error_message),
    noPriceCount: noPriceCount ?? 0,
    visibleWebshopCount: (visibleRows ?? []).filter((row) => {
      const metadata = row.product_ecommerce_metadata as { is_hidden?: boolean } | { is_hidden?: boolean }[] | null;
      const metadataRow = Array.isArray(metadata) ? metadata[0] : metadata;
      return metadataRow?.is_hidden === false;
    }).length,
    ordersCount: ordersCount ?? 0,
    lastSync: lastSync ? `${lastSync.status} / ${new Date(lastSync.started_at).toLocaleString("sr-RS")}` : null,
  };
}

export default async function AdminPage() {
  const stats = await getDashboardStats();

  return (
    <AdminShell>
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6F8F72]">Dashboard</p>
        <h2 className="mt-3 text-4xl font-light tracking-[-0.05em]">Pregled Phabis i webshop podataka.</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#6D665B]">
          Brz pregled importovanih artikala, neaktivnih artikala iz poslednjeg sync-a, proizvoda bez cene i artikala koji su vidljivi na webshopu.
        </p>
      </div>

      {!isSupabaseConfigured() ? (
        <div className="mt-8 border border-[#D7C9B7] bg-[#FDFCF8] p-5 text-sm leading-7 text-[#6D665B]">
          <strong className="text-[#1F2A44]">Supabase nije povezan.</strong> Dodaj `NEXT_PUBLIC_SUPABASE_URL`,
          `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD` i `ADMIN_AUTH_SECRET` u Vercel environment variables, pa izvrsi
          `supabase/schema.sql` u Supabase SQL editoru.
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Artikli u bazi" value={stats.productsCount} />
        <StatCard label="Neaktivni nisu usli" value={stats.inactiveSkippedCount} />
        <StatCard label="Bez cene" value={stats.noPriceCount} href="/admin/products?stock=no-price" />
        <StatCard label="Na webshopu" value={stats.visibleWebshopCount} href="/admin/products?ecommerce=visible" />
        <StatCard label="Porudzbine" value={stats.ordersCount} />
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <AdminLink href="/admin/products" title="Products admin" text="Metadata, SEO, webshop prikaz, kategorije i akcijske cene." />
        <AdminLink href="/admin/orders" title="Orders admin" text="Pregled i status porudzbina kada checkout pocne da upisuje bazu." />
        <AdminLink href="/admin/sync" title="Sync admin" text={stats.lastSync ? `Poslednji sync: ${stats.lastSync}` : "Spremno za Phabis logs i manual sync."} />
      </div>
    </AdminShell>
  );
}

function StatCard({ label, value, href }: { label: string; value: number; href?: string }) {
  const content = (
    <>
      <p className="text-[10px] uppercase tracking-[0.22em] text-[#6F8F72]">{label}</p>
      <p className="mt-3 text-3xl font-light text-[#1F2A44]">{value}</p>
    </>
  );

  if (href) {
    return (
      <Link href={href} className="block border border-[#ECE6DD] bg-[#FDFCF8] p-5 transition hover:border-[#6F8F72]">
        {content}
      </Link>
    );
  }

  return <div className="border border-[#ECE6DD] bg-[#FDFCF8] p-5">{content}</div>;
}

function AdminLink({ href, title, text }: { href: string; title: string; text: string }) {
  return (
    <Link href={href} className="block border border-[#ECE6DD] bg-[#FDFCF8] p-5 transition hover:border-[#6F8F72]">
      <h3 className="text-lg font-light text-[#1F2A44]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#6D665B]">{text}</p>
    </Link>
  );
}
