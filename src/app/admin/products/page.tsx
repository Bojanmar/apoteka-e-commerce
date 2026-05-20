import { updateProductMetadata } from "@/app/admin/actions";
import { AdminShell } from "@/components/admin-shell";
import { getAdminProductsResult } from "@/lib/catalog";
import { isSupabaseConfigured } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const { products, status, postgresStatus, error, metadataError } = await getAdminProductsResult();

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
              Upit je uspeo, ali je vratio 0 proizvoda. Proveri da Vercel env pokazuje na isti Supabase projekat u kome vidiš `products` tabelu.
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="mt-8 overflow-x-auto border border-[#ECE6DD] bg-[#FDFCF8]">
        <table className="w-full min-w-[980px] text-left text-sm">
          <thead className="border-b border-[#ECE6DD] text-[10px] uppercase tracking-[0.2em] text-[#6F8F72]">
            <tr>
              <th className="px-4 py-4">Proizvod</th>
              <th className="px-4 py-4">SKU / Barkod</th>
              <th className="px-4 py-4">Cena / Stanje</th>
              <th className="px-4 py-4">Ecommerce</th>
              <th className="px-4 py-4">Brza izmena</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECE6DD]">
            {products.map((product) => (
              <tr key={product.id} className="align-top">
                <td className="px-4 py-4">
                  <p className="font-medium text-[#1F2A44]">{product.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#6D665B]">{product.category}</p>
                  <p className="mt-2 max-w-xs text-xs leading-5 text-[#6D665B]">{product.description}</p>
                </td>
                <td className="px-4 py-4 text-xs leading-6 text-[#6D665B]">
                  <p>SKU: {product.sku ?? "-"}</p>
                  <p>Barkod: {product.barcode ?? "-"}</p>
                  <p>Phabis: {product.phabis_id ?? "-"}</p>
                </td>
                <td className="px-4 py-4 text-sm text-[#1F2A44]">
                  <p>{product.price} RSD</p>
                  <p className="mt-1 text-xs text-[#6D665B]">Stanje: {product.stock}</p>
                  <p className="mt-1 text-xs text-[#6D665B]">{product.is_active ? "Aktivan" : "Neaktivan"}</p>
                </td>
                <td className="px-4 py-4 text-xs leading-6 text-[#6D665B]">
                  <p>Featured: {product.metadata?.is_featured ? "Da" : "Ne"}</p>
                  <p>Sakriven: {product.metadata?.is_hidden ? "Da" : "Ne"}</p>
                  <p>Akcija: {product.metadata?.is_on_sale ? `${product.metadata.sale_price ?? "-"} RSD` : "Ne"}</p>
                </td>
                <td className="px-4 py-4">
                  <form action={updateProductMetadata} className="grid min-w-[260px] gap-2">
                    <input type="hidden" name="productId" value={product.id} />
                    <input name="customTitle" defaultValue={product.metadata?.custom_title ?? ""} placeholder="Custom title" className="h-9 border border-[#ECE6DD] bg-transparent px-3 text-xs outline-none focus:border-[#1F2A44]" />
                    <input name="badge" defaultValue={product.metadata?.badge ?? ""} placeholder="Badge" className="h-9 border border-[#ECE6DD] bg-transparent px-3 text-xs outline-none focus:border-[#1F2A44]" />
                    <input name="salePrice" defaultValue={product.metadata?.sale_price ?? ""} placeholder="Akcijska cena" className="h-9 border border-[#ECE6DD] bg-transparent px-3 text-xs outline-none focus:border-[#1F2A44]" />
                    <div className="grid grid-cols-2 gap-2 text-xs text-[#1F2A44]">
                      <label className="flex items-center gap-2"><input name="isFeatured" type="checkbox" defaultChecked={product.metadata?.is_featured} /> Featured</label>
                      <label className="flex items-center gap-2"><input name="isHidden" type="checkbox" defaultChecked={product.metadata?.is_hidden} /> Hidden</label>
                      <label className="flex items-center gap-2"><input name="isOnSale" type="checkbox" defaultChecked={product.metadata?.is_on_sale} /> Akcija</label>
                    </div>
                    <input name="featuredSection" defaultValue={product.metadata?.featured_section ?? ""} placeholder="Sekcija: aktuelno/najprodavaniji" className="h-9 border border-[#ECE6DD] bg-transparent px-3 text-xs outline-none focus:border-[#1F2A44]" />
                    <input name="sortOrder" defaultValue={product.metadata?.sort_order ?? 0} placeholder="Sort order" className="h-9 border border-[#ECE6DD] bg-transparent px-3 text-xs outline-none focus:border-[#1F2A44]" />
                    <input type="hidden" name="customDescription" value={product.metadata?.custom_description ?? ""} />
                    <input type="hidden" name="seoTitle" value={product.metadata?.seo_title ?? ""} />
                    <input type="hidden" name="seoDescription" value={product.metadata?.seo_description ?? ""} />
                    <input type="hidden" name="customImageUrl" value={product.metadata?.custom_image_url ?? ""} />
                    <button disabled={!isSupabaseConfigured()} className="mt-1 h-9 bg-[#1F2A44] text-[10px] font-semibold uppercase tracking-[0.18em] text-white disabled:opacity-40">
                      Sačuvaj
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
