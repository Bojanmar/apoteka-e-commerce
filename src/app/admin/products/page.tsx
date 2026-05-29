import Link from "next/link";
import { updateProductMetadata } from "@/app/admin/actions";
import { AdminShell } from "@/components/admin-shell";
import { getAdminProductsResult } from "@/lib/catalog";
import { isSupabaseConfigured } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

const formatter = new Intl.NumberFormat("sr-RS");

type AdminProductsSearchParams = Promise<{
  q?: string;
  category?: string;
  stock?: string;
  ecommerce?: string;
  page?: string;
}>;

function normalize(value: string | null | undefined) {
  return (value ?? "").trim().toLowerCase();
}

export default async function AdminProductsPage({ searchParams }: { searchParams: AdminProductsSearchParams }) {
  const filters = await searchParams;
  const query = normalize(filters.q);
  const category = filters.category ?? "all";
  const stock = filters.stock ?? "active";
  const ecommerce = filters.ecommerce ?? "all";
  const page = Math.max(Number(filters.page ?? 1) || 1, 1);
  const pageSize = 25;
  const { products, total, categories, status, postgresStatus, error, metadataError } = await getAdminProductsResult({
    query,
    category,
    stock,
    ecommerce,
    page,
    pageSize,
  });
  const totalPages = Math.max(Math.ceil(total / pageSize), 1);
  const makePageHref = (nextPage: number) => {
    const params = new URLSearchParams();
    if (filters.q) params.set("q", filters.q);
    if (category !== "all") params.set("category", category);
    if (stock !== "active") params.set("stock", stock);
    if (ecommerce !== "all") params.set("ecommerce", ecommerce);
    if (nextPage > 1) params.set("page", String(nextPage));
    const suffix = params.toString();
    return suffix ? `/admin/products?${suffix}` : "/admin/products";
  };

  return (
    <AdminShell>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6F8F72]">Products admin</p>
          <h2 className="mt-3 text-4xl font-light tracking-[-0.05em]">Proizvodi i ecommerce metadata.</h2>
        </div>
        <p className="text-sm text-[#6D665B]">{isSupabaseConfigured() ? "Supabase aktivan" : "Mock fallback prikaz"}</p>
      </div>

      {error || metadataError || !products.length ? (
        <div className="mt-6 border border-[#D7C9B7] bg-[#FDFCF8] p-4 text-sm leading-7 text-[#6D665B]">
          <p className="font-medium text-[#1F2A44]">Supabase dijagnostika</p>
          <p>Host: {status.host ?? "-"}</p>
          <p>Admin key: {status.hasAdminKey ? `postavljen (${status.keySource})` : "nije postavljen"}</p>
          <p>Postgres URL: {postgresStatus.hasUrl ? `postavljen (${postgresStatus.host})` : "nije postavljen"}</p>
          {error ? <p className="text-[#8A4B3B]">Products error: {error}</p> : null}
          {metadataError ? <p className="text-[#8A4B3B]">Metadata error: {metadataError}</p> : null}
          {!error && !products.length ? (
            <p className="text-[#8A4B3B]">
              Upit je uspeo, ali je vratio 0 proizvoda. Proveri da Vercel env pokazuje na isti Supabase projekat u kome vidis products tabelu.
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 border border-[#ECE6DD] bg-[#FDFCF8] p-4 lg:grid-cols-[1.35fr_0.8fr_0.8fr_0.8fr_auto]">
        <form id="admin-product-filters" className="contents">
          <label className="grid gap-2 text-[10px] uppercase tracking-[0.2em] text-[#6F8F72]">
            Pretraga
            <input
              name="q"
              defaultValue={filters.q ?? ""}
              placeholder="Naziv, SKU, barkod, brend..."
              className="h-11 border border-[#ECE6DD] bg-transparent px-3 text-sm normal-case tracking-normal text-[#1F2A44] outline-none focus:border-[#1F2A44]"
            />
          </label>
          <label className="grid gap-2 text-[10px] uppercase tracking-[0.2em] text-[#6F8F72]">
            Kategorija
            <select name="category" defaultValue={category} className="h-11 border border-[#ECE6DD] bg-transparent px-3 text-sm normal-case tracking-normal text-[#1F2A44] outline-none focus:border-[#1F2A44]">
              <option value="all">Sve kategorije</option>
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-[10px] uppercase tracking-[0.2em] text-[#6F8F72]">
            Status / stanje
            <select name="stock" defaultValue={stock} className="h-11 border border-[#ECE6DD] bg-transparent px-3 text-sm normal-case tracking-normal text-[#1F2A44] outline-none focus:border-[#1F2A44]">
              <option value="active">Samo aktivni</option>
              <option value="all">Svi artikli</option>
              <option value="in-stock">Na stanju</option>
              <option value="out-of-stock">Nema na stanju</option>
              <option value="inactive">Neaktivni</option>
            </select>
          </label>
          <label className="grid gap-2 text-[10px] uppercase tracking-[0.2em] text-[#6F8F72]">
            Ecommerce
            <select name="ecommerce" defaultValue={ecommerce} className="h-11 border border-[#ECE6DD] bg-transparent px-3 text-sm normal-case tracking-normal text-[#1F2A44] outline-none focus:border-[#1F2A44]">
              <option value="all">Sve</option>
              <option value="featured">Featured</option>
              <option value="hidden">Sakriveni</option>
              <option value="sale">Na akciji</option>
            </select>
          </label>
          <div className="flex items-end gap-2">
            <button className="h-11 bg-[#1F2A44] px-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">Filtriraj</button>
            <Link href="/admin/products" className="grid h-11 place-items-center border border-[#ECE6DD] px-4 text-[10px] uppercase tracking-[0.16em] text-[#6D665B]">
              Reset
            </Link>
          </div>
        </form>
      </div>

      <div className="mt-4 border border-[#ECE6DD] bg-[#FDFCF8] p-4 text-xs leading-6 text-[#6D665B]">
        <p>
          Prikazano <strong className="text-[#1F2A44]">{products.length}</strong> od <strong className="text-[#1F2A44]">{total}</strong> proizvoda.
          <span className="ml-3">Strana {page} / {totalPages}</span>
        </p>
      </div>

      <div className="mt-8 overflow-x-auto border border-[#ECE6DD] bg-[#FDFCF8]">
        <table className="w-full min-w-[1380px] text-left text-sm">
          <thead className="border-b border-[#ECE6DD] text-[10px] uppercase tracking-[0.2em] text-[#6F8F72]">
            <tr>
              <th className="px-4 py-4">Proizvod</th>
              <th className="px-4 py-4">SKU / Barkod</th>
              <th className="px-4 py-4">Phabis cena / Stanje</th>
              <th className="px-4 py-4">Ecommerce</th>
              <th className="px-4 py-4">Brza izmena</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECE6DD]">
            {products.map((product) => (
              <tr key={product.id} className="align-top">
                <td className="px-4 py-4">
                  <div className="flex gap-4">
                    <div className="relative h-20 w-20 shrink-0 border border-[#ECE6DD] bg-[#F3EDE3]">
                      {product.metadata?.custom_image_url || product.image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={product.metadata?.custom_image_url || product.image_url || ""}
                          alt={product.name}
                          className="h-full w-full object-contain p-2"
                        />
                      ) : (
                        <span className="grid h-full place-items-center text-[10px] uppercase tracking-[0.16em] text-[#6D665B]">Nema slike</span>
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-[#1F2A44]">{product.metadata?.custom_title || product.name}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#6D665B]">{product.category}</p>
                      <p className="mt-2 max-w-xs text-xs leading-5 text-[#6D665B]">{product.description}</p>
                      {product.metadata?.custom_image_url ? <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-[#6F8F72]">Custom image override</p> : null}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-xs leading-6 text-[#6D665B]">
                  <p>SKU: {product.sku ?? "-"}</p>
                  <p>Barkod: {product.barcode ?? "-"}</p>
                  <p>Phabis: {product.phabis_id ?? "-"}</p>
                </td>
                <td className="px-4 py-4 text-sm text-[#1F2A44]">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#6F8F72]">Phabis cena</p>
                  <p className="mt-1 text-base">{formatter.format(product.price)} RSD</p>
                  {product.unit_price ? <p className="mt-1 text-xs text-[#6D665B]">{product.unit_price}</p> : null}
                  <p className="mt-1 text-xs text-[#6D665B]">Stanje: {product.stock}</p>
                  <p className="mt-1 text-xs text-[#6D665B]">{product.is_active ? "Aktivan" : "Neaktivan"}</p>
                </td>
                <td className="px-4 py-4 text-xs leading-6 text-[#6D665B]">
                  <p>Featured: {product.metadata?.is_featured ? "Da" : "Ne"}</p>
                  <p>Sakriven: {product.metadata?.is_hidden ? "Da" : "Ne"}</p>
                  <p>
                    Webshop akcijska cena:{" "}
                    {product.metadata?.is_on_sale && product.metadata.sale_price
                      ? `${formatter.format(product.metadata.sale_price)} RSD`
                      : "Nije ukljucena"}
                  </p>
                </td>
                <td className="px-4 py-4">
                  <form action={updateProductMetadata} encType="multipart/form-data" className="grid min-w-[640px] grid-cols-3 gap-2">
                    <input type="hidden" name="productId" value={product.id} />
                    <input name="customTitle" defaultValue={product.metadata?.custom_title ?? ""} placeholder="Custom title" className="h-8 border border-[#ECE6DD] bg-transparent px-3 text-xs outline-none focus:border-[#1F2A44]" />
                    <input name="badge" defaultValue={product.metadata?.badge ?? ""} placeholder="Badge" className="h-8 border border-[#ECE6DD] bg-transparent px-3 text-xs outline-none focus:border-[#1F2A44]" />
                    <label className="grid gap-1 text-[10px] uppercase tracking-[0.16em] text-[#6F8F72]">
                      Webshop akcijska cena
                      <input name="salePrice" defaultValue={product.metadata?.sale_price ?? ""} placeholder={`Phabis: ${formatter.format(product.price)} RSD`} className="h-8 border border-[#ECE6DD] bg-transparent px-3 text-xs normal-case tracking-normal text-[#1F2A44] outline-none focus:border-[#1F2A44]" />
                    </label>
                    <textarea name="customDescription" defaultValue={product.metadata?.custom_description ?? ""} placeholder="Custom opis za sajt" className="col-span-3 min-h-20 resize-y border border-[#ECE6DD] bg-transparent px-3 py-2 text-xs leading-5 outline-none focus:border-[#1F2A44]" />
                    <input name="seoTitle" defaultValue={product.metadata?.seo_title ?? ""} placeholder="SEO title" className="h-8 border border-[#ECE6DD] bg-transparent px-3 text-xs outline-none focus:border-[#1F2A44]" />
                    <input name="seoDescription" defaultValue={product.metadata?.seo_description ?? ""} placeholder="SEO description" className="col-span-2 h-8 border border-[#ECE6DD] bg-transparent px-3 text-xs outline-none focus:border-[#1F2A44]" />
                    <input name="featuredSection" defaultValue={product.metadata?.featured_section ?? ""} placeholder="Sekcija: aktuelno/najprodavaniji" className="h-8 border border-[#ECE6DD] bg-transparent px-3 text-xs outline-none focus:border-[#1F2A44]" />
                    <input name="sortOrder" defaultValue={product.metadata?.sort_order ?? 0} placeholder="Sort order" className="h-8 border border-[#ECE6DD] bg-transparent px-3 text-xs outline-none focus:border-[#1F2A44]" />
                    <input name="customImageUrl" defaultValue={product.metadata?.custom_image_url ?? ""} placeholder="Custom image URL" className="h-8 border border-[#ECE6DD] bg-transparent px-3 text-xs outline-none focus:border-[#1F2A44]" />
                    <input name="saleStartDate" type="datetime-local" defaultValue={product.metadata?.sale_start_date ? product.metadata.sale_start_date.slice(0, 16) : ""} className="h-8 border border-[#ECE6DD] bg-transparent px-3 text-xs outline-none focus:border-[#1F2A44]" />
                    <input name="saleEndDate" type="datetime-local" defaultValue={product.metadata?.sale_end_date ? product.metadata.sale_end_date.slice(0, 16) : ""} className="h-8 border border-[#ECE6DD] bg-transparent px-3 text-xs outline-none focus:border-[#1F2A44]" />
                    <label className="col-span-2 grid h-8 cursor-pointer place-items-center border border-dashed border-[#D7C9B7] px-3 text-[10px] uppercase tracking-[0.16em] text-[#6D665B]">
                      Upload slike
                      <input name="productImage" type="file" accept="image/*" className="sr-only" />
                    </label>
                    <div className="grid grid-cols-3 items-center gap-2 text-xs text-[#1F2A44]">
                      <label className="flex items-center gap-2"><input name="isFeatured" type="checkbox" defaultChecked={product.metadata?.is_featured} /> Featured</label>
                      <label className="flex items-center gap-2"><input name="isHidden" type="checkbox" defaultChecked={product.metadata?.is_hidden} /> Hidden</label>
                      <label className="flex items-center gap-2"><input name="isOnSale" type="checkbox" defaultChecked={product.metadata?.is_on_sale} /> Akcija</label>
                    </div>
                    <button disabled={!postgresStatus.hasUrl && !isSupabaseConfigured()} className="col-span-3 h-8 bg-[#1F2A44] text-[10px] font-semibold uppercase tracking-[0.18em] text-white disabled:opacity-40">
                      Sacuvaj
                    </button>
                  </form>
                </td>
              </tr>
            ))}
            {!products.length ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-sm text-[#6D665B]">
                  Nema proizvoda za izabrane filtere.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {totalPages > 1 ? (
        <nav className="mt-5 flex items-center justify-end gap-2 text-[10px] uppercase tracking-[0.18em]" aria-label="Paginacija admin proizvoda">
          <Link
            href={makePageHref(Math.max(page - 1, 1))}
            aria-disabled={page <= 1}
            className={`grid h-10 place-items-center border border-[#ECE6DD] px-4 ${page <= 1 ? "pointer-events-none opacity-40" : "text-[#1F2A44]"}`}
          >
            Prethodna
          </Link>
          <Link
            href={makePageHref(Math.min(page + 1, totalPages))}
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
