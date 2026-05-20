import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";
import { getAdminProducts } from "@/lib/catalog";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

async function getDashboardStats() {
  const products = await getAdminProducts();
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    return {
      productsCount: products.length,
      hiddenCount: 0,
      featuredCount: 0,
      ordersCount: 0,
      lastSync: null as string | null,
    };
  }

  const [{ count: ordersCount }, { data: lastSync }] = await Promise.all([
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase.from("sync_logs").select("status, started_at").order("started_at", { ascending: false }).limit(1).maybeSingle(),
  ]);

  return {
    productsCount: products.length,
    hiddenCount: products.filter((product) => product.metadata?.is_hidden).length,
    featuredCount: products.filter((product) => product.metadata?.is_featured).length,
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
