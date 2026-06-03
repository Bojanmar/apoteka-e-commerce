import { updateCatalogSettings } from "@/app/admin/actions";
import { AdminShell } from "@/components/admin-shell";
import { getCatalogSettings } from "@/lib/catalog-settings";
import { getPostgresClient } from "@/lib/postgres";

export const dynamic = "force-dynamic";

async function getSourceCounts() {
  const sql = getPostgresClient();
  if (!sql) return { phabis: 0, wordpress: 0, wordpressRaw: 0 };

  const [counts] = await sql<{ phabis: number; wordpress: number; wordpress_raw: number }[]>`
    select
      (select count(*)::int from products where source = 'phabis') as phabis,
      (select count(*)::int from products where source = 'wordpress') as wordpress,
      (select count(*)::int from wordpress_products_raw) as wordpress_raw
  `;

  return {
    phabis: Number(counts?.phabis ?? 0),
    wordpress: Number(counts?.wordpress ?? 0),
    wordpressRaw: Number(counts?.wordpress_raw ?? 0),
  };
}

export default async function AdminSettingsPage() {
  const [settings, counts] = await Promise.all([getCatalogSettings(), getSourceCounts()]);

  return (
    <AdminShell>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6F8F72]">Podešavanja</p>
          <h2 className="mt-3 text-4xl font-light tracking-[-0.05em]">Izvor kataloga.</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#6D665B]">
            Ovo podešavanje bira koji skup proizvoda javni webshop koristi za listu proizvoda, stranice proizvoda,
            sitemap i checkout validaciju.
          </p>
        </div>
        <p className="text-sm text-[#6D665B]">
          Aktivno: <strong className="text-[#1F2A44]">{settings.activeSource === "wordpress" ? "WordPress import" : "Phabis"}</strong>
        </p>
      </div>

      <section className="mt-8 border border-[#ECE6DD] bg-[#FDFCF8] p-5">
        <form action={updateCatalogSettings} className="grid gap-5 md:max-w-xl">
          <label className="grid gap-2 text-[10px] uppercase tracking-[0.2em] text-[#6F8F72]">
            Aktivni izvor
            <select
              name="activeSource"
              defaultValue={settings.activeSource}
              className="h-12 border border-[#ECE6DD] bg-transparent px-3 text-sm normal-case tracking-normal text-[#1F2A44] outline-none focus:border-[#1F2A44]"
            >
              <option value="wordpress">WordPress import ({counts.wordpress.toLocaleString("sr-RS")} proizvoda)</option>
              <option value="phabis">Phabis ({counts.phabis.toLocaleString("sr-RS")} proizvoda)</option>
            </select>
          </label>
          <button className="h-11 w-fit bg-[#1F2A44] px-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
            Sačuvaj podešavanje
          </button>
        </form>
      </section>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Stat label="WordPress products" value={counts.wordpress} text="Normalizovani proizvodi u glavnoj products tabeli." />
        <Stat label="WP raw tabela" value={counts.wordpressRaw} text="Originalni CSV podaci: opisi, cene, lager, kategorije, slike i raw kolone." />
        <Stat label="Phabis products" value={counts.phabis} text="Phabis artikli ostaju u bazi i mogu opet biti aktivni izvor." />
      </div>
    </AdminShell>
  );
}

function Stat({ label, value, text }: { label: string; value: number; text: string }) {
  return (
    <div className="border border-[#ECE6DD] bg-[#FDFCF8] p-5">
      <p className="text-[10px] uppercase tracking-[0.22em] text-[#6F8F72]">{label}</p>
      <p className="mt-3 text-3xl font-light text-[#1F2A44]">{value.toLocaleString("sr-RS")}</p>
      <p className="mt-2 text-xs leading-5 text-[#6D665B]">{text}</p>
    </div>
  );
}
