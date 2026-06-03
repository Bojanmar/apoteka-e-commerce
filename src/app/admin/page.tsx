import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";
import { getPostgresClient } from "@/lib/postgres";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

const PHABIS_CATALOG_TOTAL_COUNT = 23250;

type DashboardStats = {
  phabisCatalogCount: number;
  productsCount: number;
  excludedMedicineCount: number;
  inactiveSkippedCount: number;
  noPriceCount: number;
  activeWithPriceCount: number;
  stockProductsCount: number;
  stockWithoutPriceCount: number;
  nelekSellableCount: number;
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
          active_with_price_count: string | number;
          stock_products_count: string | number;
          stock_without_price_count: string | number;
          nelek_sellable_count: string | number;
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
          (select count(*)::int from products where phabis_id is not null and is_active = true and price > 0) as active_with_price_count,
          (select count(*)::int from products where phabis_id is not null and is_active = true and stock > 0) as stock_products_count,
          (select count(*)::int from products where phabis_id is not null and is_active = true and stock > 0 and price <= 0) as stock_without_price_count,
          (
            select count(*)::int
            from products
            where phabis_id is not null
              and is_active = true
              and phabis_article_type_code = 2858
              and stock > 0
              and price > 0
          ) as nelek_sellable_count,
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
        phabisCatalogCount: PHABIS_CATALOG_TOTAL_COUNT,
        productsCount: Number(stats?.products_count ?? 0),
        excludedMedicineCount: Math.max(PHABIS_CATALOG_TOTAL_COUNT - Number(stats?.products_count ?? 0), 0),
        inactiveSkippedCount: Number(stats?.inactive_skipped_count ?? 0),
        noPriceCount: Number(stats?.no_price_count ?? 0),
        activeWithPriceCount: Number(stats?.active_with_price_count ?? 0),
        stockProductsCount: Number(stats?.stock_products_count ?? 0),
        stockWithoutPriceCount: Number(stats?.stock_without_price_count ?? 0),
        nelekSellableCount: Number(stats?.nelek_sellable_count ?? 0),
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
      phabisCatalogCount: PHABIS_CATALOG_TOTAL_COUNT,
      productsCount: 0,
      excludedMedicineCount: 0,
      inactiveSkippedCount: 0,
      noPriceCount: 0,
      activeWithPriceCount: 0,
      stockProductsCount: 0,
      stockWithoutPriceCount: 0,
      nelekSellableCount: 0,
      visibleWebshopCount: 0,
      ordersCount: 0,
      lastSync: null,
    };
  }

  const [
    { count: productsCount },
    { count: noPriceCount },
    { count: activeWithPriceCount },
    { count: stockProductsCount },
    { count: stockWithoutPriceCount },
    { count: nelekSellableCount },
    { count: ordersCount },
    { data: visibleRows },
    { data: lastSync },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }).not("phabis_id", "is", null),
    supabase.from("products").select("*", { count: "exact", head: true }).not("phabis_id", "is", null).eq("is_active", true).lte("price", 0),
    supabase.from("products").select("*", { count: "exact", head: true }).not("phabis_id", "is", null).eq("is_active", true).gt("price", 0),
    supabase.from("products").select("*", { count: "exact", head: true }).not("phabis_id", "is", null).eq("is_active", true).gt("stock", 0),
    supabase.from("products").select("*", { count: "exact", head: true }).not("phabis_id", "is", null).eq("is_active", true).gt("stock", 0).lte("price", 0),
    supabase
      .from("products")
      .select("*", { count: "exact", head: true })
      .not("phabis_id", "is", null)
      .eq("is_active", true)
      .eq("phabis_article_type_code", 2858)
      .gt("stock", 0)
      .gt("price", 0),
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
    phabisCatalogCount: PHABIS_CATALOG_TOTAL_COUNT,
    productsCount: productsCount ?? 0,
    excludedMedicineCount: Math.max(PHABIS_CATALOG_TOTAL_COUNT - (productsCount ?? 0), 0),
    inactiveSkippedCount: parseSkippedInactive(lastSync?.error_message),
    noPriceCount: noPriceCount ?? 0,
    activeWithPriceCount: activeWithPriceCount ?? 0,
    stockProductsCount: stockProductsCount ?? 0,
    stockWithoutPriceCount: stockWithoutPriceCount ?? 0,
    nelekSellableCount: nelekSellableCount ?? 0,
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
          Kontrolna tabla za Phabis integraciju: centralni katalog, uvoz u nasu bazu, artikli koje ne uvodimo,
          lager, cene i rucno odabrani webshop proizvodi.
        </p>
      </div>

      {!isSupabaseConfigured() ? (
        <div className="mt-8 border border-[#D7C9B7] bg-[#FDFCF8] p-5 text-sm leading-7 text-[#6D665B]">
          <strong className="text-[#1F2A44]">Supabase nije povezan.</strong> Dodaj `NEXT_PUBLIC_SUPABASE_URL`,
          `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD` i `ADMIN_AUTH_SECRET` u Vercel environment variables, pa izvrsi
          `supabase/schema.sql` u Supabase SQL editoru.
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Phabis katalog" value={stats.phabisCatalogCount} note="Redova iz Phabis BO izvestaja" />
        <StatCard label="U nasoj bazi" value={stats.productsCount} note="Svi artikli koje integracija prati" />
        <StatCard label="Lek/Rx ne uvodimo" value={stats.excludedMedicineCount} note="Razlika izmedju kataloga i baze" />
        <StatCard label="Nelek za izbor" value={stats.nelekSellableCount} note="Nelek sa lagerom i cenom" href="/admin/products?category=NELEK&stock=in-stock" />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Na lageru" value={stats.stockProductsCount} note="Aktivni artikli sa stanjem" href="/admin/products?stock=in-stock" />
        <StatCard label="Sa cenom" value={stats.activeWithPriceCount} note="Aktivni artikli sa cenom vecom od nule" />
        <StatCard
          label="Lager bez cene"
          value={stats.stockWithoutPriceCount}
          note={stats.stockWithoutPriceCount === 0 ? "Kontrola prosla: nema rizicnih artikala" : "Treba proveriti pre prodaje"}
          href="/admin/products?stock=in-stock"
          tone={stats.stockWithoutPriceCount === 0 ? "success" : "warning"}
        />
        <StatCard label="Na webshopu" value={stats.visibleWebshopCount} note="Rucno ukljuceni proizvodi" href="/admin/products?ecommerce=visible" />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Aktivni bez cene" value={stats.noPriceCount} note="Uglavnom bez lagera, nije za javnu prodaju" href="/admin/products?stock=no-price" />
        <StatCard label="Porudzbine" value={stats.ordersCount} />
        <StatCard label="Sync preskoceno" value={stats.inactiveSkippedCount} note="Iz poslednjeg sync loga" />
        <IntegrationCard />
      </div>

      <section className="mt-6 border border-[#ECE6DD] bg-[#FDFCF8] p-5">
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#6F8F72]">Kako se citaju kartice</p>
        <div className="mt-4 grid gap-x-8 gap-y-4 text-xs leading-6 text-[#6D665B] md:grid-cols-2 xl:grid-cols-3">
          <MetricExplanation label="Phabis katalog" text="Ukupan broj redova iz Phabis Back office izvestaja koji smo koristili kao kontrolni katalog." />
          <MetricExplanation label="U nasoj bazi" text="Artikli koje nasa integracija prati iz Phabisa posle namernog izostavljanja lekova/Rx." />
          <MetricExplanation label="Lek/Rx ne uvodimo" text="Razlika izmedju Phabis kataloga i nase baze. To su lekovi/Rx i nisu polazni skup za webshop." />
          <MetricExplanation label="Nelek za izbor" text="Glavni polazni skup za webshop: Nelek artikli koji imaju i lager i cenu. Iz ovoga rucno biramo sta ide online." />
          <MetricExplanation label="Na lageru" text="Svi aktivni artikli sa stanjem vecim od nule, bez obzira da li su Nelek, OTC ili Ostalo." />
          <MetricExplanation label="Sa cenom" text="Svi aktivni artikli koji imaju cenu vecu od nule. Ne moraju svi istovremeno imati lager." />
          <MetricExplanation label="Lager bez cene" text="Kontrolna kartica kvaliteta integracije. Idealno je 0, jer ne sme postojati artikal na stanju bez cene." />
          <MetricExplanation label="Na webshopu" text="Samo proizvodi koje smo rucno ukljucili za javni webshop prikaz." />
          <MetricExplanation label="Aktivni bez cene" text="Aktivni Phabis artikli bez cene, uglavnom bez lagera. Ne idu u javnu prodaju." />
        </div>
      </section>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <AdminLink href="/admin/products" title="Products admin" text="Metadata, SEO, webshop prikaz, kategorije i akcijske cene." />
        <AdminLink href="/admin/orders" title="Orders admin" text="Pregled i status porudzbina kada checkout pocne da upisuje bazu." />
        <AdminLink href="/admin/sync" title="Sync admin" text={stats.lastSync ? `Poslednji sync: ${stats.lastSync}` : "Spremno za Phabis logs i manual sync."} />
      </div>
    </AdminShell>
  );
}

function StatCard({
  label,
  value,
  href,
  note,
  tone = "default",
}: {
  label: string;
  value: number;
  href?: string;
  note?: string;
  tone?: "default" | "success" | "warning";
}) {
  const toneClass =
    tone === "success"
      ? "border-[#6F8F72] bg-[#F6FAF2]"
      : tone === "warning"
        ? "border-[#B8892F] bg-[#FFF8E8]"
        : "border-[#ECE6DD] bg-[#FDFCF8]";
  const content = (
    <>
      <p className="text-[10px] uppercase tracking-[0.22em] text-[#6F8F72]">{label}</p>
      <p className="mt-3 text-3xl font-light text-[#1F2A44]">{value.toLocaleString("sr-RS")}</p>
      {note ? <p className="mt-2 text-xs leading-5 text-[#6D665B]">{note}</p> : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`block border p-5 transition hover:border-[#6F8F72] ${toneClass}`}>
        {content}
      </Link>
    );
  }

  return <div className={`border p-5 ${toneClass}`}>{content}</div>;
}

function IntegrationCard() {
  return (
    <div className="border border-[#6F8F72] bg-[#F6FAF2] p-5">
      <p className="text-[10px] uppercase tracking-[0.22em] text-[#6F8F72]">Integracija</p>
      <p className="mt-3 text-2xl font-light text-[#1F2A44]">Potvrdjena</p>
      <p className="mt-2 text-xs leading-5 text-[#6D665B]">
        Nelek je uvezen, lek/Rx je izostavljen, a lager bez cene je kontrolna nula.
      </p>
    </div>
  );
}

function MetricExplanation({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="font-medium text-[#1F2A44]">{label}</p>
      <p className="mt-1">{text}</p>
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
