"use client";

import type { ReactNode } from "react";
import { updateProductMetadata } from "@/app/admin/actions";
import { categories } from "@/data/categories";
import type { AdminProduct } from "@/lib/catalog";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const priceFormatter = new Intl.NumberFormat("sr-RS");

function dateTimeLocal(value: string | null | undefined) {
  return value ? value.slice(0, 16) : "";
}

export function AdminProductEditDrawer({ product, disabled }: { product: AdminProduct; disabled: boolean }) {
  const metadata = product.metadata;
  const activeCategory = metadata?.featured_section || "";

  return (
    <Sheet>
      <SheetTrigger className="inline-flex h-10 items-center justify-center border border-[#D7C9B7] px-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1F2A44] transition hover:border-[#6F8F72] hover:text-[#6F8F72]">
        Izmeni
      </SheetTrigger>
      <SheetContent
        side="right"
        className="z-[220] w-[94vw] max-w-[720px] overflow-y-auto overflow-x-hidden border-l border-[#D7C9B7] bg-[#FBF8F4] px-5 py-8 text-[#1F2A44] sm:px-8"
      >
        <SheetTitle className="pr-10 text-left text-2xl font-light tracking-[-0.04em] text-[#1F2A44]">
          Brza izmena artikla
        </SheetTitle>
        <div className="mt-2 pr-10 text-sm leading-6 text-[#6D665B]">
          <p className="font-medium text-[#1F2A44]">{product.name}</p>
          <p>
            Phabis cena: {priceFormatter.format(product.price)} RSD · Stanje: {product.stock}
          </p>
        </div>

        <form action={updateProductMetadata} encType="multipart/form-data" className="mt-8 grid min-w-0 gap-4">
          <input type="hidden" name="productId" value={product.id} />
          <input type="hidden" name="visibilityMode" value="webshop" />

          <div className="grid min-w-0 gap-4 md:grid-cols-2">
            <Field label="Naziv za webshop">
              <input name="customTitle" defaultValue={metadata?.custom_title ?? ""} placeholder={product.name} className="admin-input" />
            </Field>
            <Field label="Bedz / oznaka">
              <input name="badge" defaultValue={metadata?.badge ?? ""} placeholder="npr. -15%" className="admin-input" />
            </Field>
          </div>

          <Field label="Opis za webshop">
            <textarea
              name="customDescription"
              defaultValue={metadata?.custom_description ?? ""}
              placeholder="Opis koji se prikazuje na sajtu"
              className="min-h-28 resize-y border border-[#ECE6DD] bg-transparent px-3 py-3 text-sm leading-6 outline-none focus:border-[#1F2A44]"
            />
          </Field>

          <div className="grid min-w-0 gap-4 md:grid-cols-[1.4fr_0.6fr]">
            <Field label="Webshop kategorija">
              <select name="featuredSection" defaultValue={activeCategory} className="admin-input">
                <option value="">Bez webshop kategorije</option>
                {categories.filter((category) => category.name !== "AKCIJE").map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Redosled prikaza">
              <input name="sortOrder" type="number" defaultValue={metadata?.sort_order ?? 0} className="admin-input" />
            </Field>
          </div>

          <div className="grid min-w-0 gap-4 md:grid-cols-2">
            <Field label="SEO title">
              <input name="seoTitle" defaultValue={metadata?.seo_title ?? ""} className="admin-input" />
            </Field>
            <Field label="SEO description">
              <input name="seoDescription" defaultValue={metadata?.seo_description ?? ""} className="admin-input" />
            </Field>
          </div>

          <div className="grid min-w-0 gap-4 md:grid-cols-[1fr_180px]">
            <Field label="Custom image URL">
              <input name="customImageUrl" defaultValue={metadata?.custom_image_url ?? ""} placeholder="URL iz product-images bucket-a" className="admin-input" />
            </Field>
            <label className="grid cursor-pointer content-end gap-2 text-[10px] uppercase tracking-[0.18em] text-[#6F8F72]">
              Upload slike
              <span className="grid h-11 place-items-center border border-dashed border-[#D7C9B7] px-3 text-[#6D665B]">
                Izaberi sliku
              </span>
              <input name="productImage" type="file" accept="image/*" className="sr-only" />
            </label>
          </div>

          <div className="min-w-0 border border-[#ECE6DD] p-4">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#6F8F72]">Cene</p>
            <div className="mt-4 grid min-w-0 gap-4 md:grid-cols-[140px_1fr]">
              <div className="border border-[#ECE6DD] px-3 py-2 text-sm">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#6F8F72]">Phabis cena</p>
                <p className="mt-1 text-lg">{priceFormatter.format(product.price)} RSD</p>
              </div>
              <div className="grid min-w-0 gap-3">
                <Field label="Webshop akcijska cena">
                  <input name="salePrice" defaultValue={metadata?.sale_price ?? ""} placeholder="npr. 990" className="admin-input" />
                </Field>
                <label className="flex items-center gap-2 text-sm text-[#1F2A44]">
                  <input name="isOnSale" type="checkbox" defaultChecked={metadata?.is_on_sale} />
                  Akcija ukljucena
                </label>
              </div>
            </div>
            <div className="mt-4 grid min-w-0 gap-4 md:grid-cols-2">
              <Field label="Akcija pocinje">
                <input name="saleStartDate" type="datetime-local" defaultValue={dateTimeLocal(metadata?.sale_start_date)} className="admin-input" />
              </Field>
              <Field label="Akcija se zavrsava">
                <input name="saleEndDate" type="datetime-local" defaultValue={dateTimeLocal(metadata?.sale_end_date)} className="admin-input" />
              </Field>
            </div>
          </div>

          <div className="grid min-w-0 gap-3 border border-[#ECE6DD] p-4 text-sm text-[#1F2A44] md:grid-cols-3">
            <label className="flex items-center gap-2">
              <input name="isWebshopVisible" type="checkbox" defaultChecked={!metadata?.is_hidden} />
              Prikazi na webshopu
            </label>
            <label className="flex items-center gap-2">
              <input name="isFeatured" type="checkbox" defaultChecked={metadata?.is_featured} />
              Featured
            </label>
            <span className="text-[#6D665B]">{product.is_active ? "Phabis aktivan" : "Phabis neaktivan"}</span>
          </div>

          <button
            disabled={disabled}
            className="mt-2 h-12 bg-[#1F2A44] text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#C79A3B] disabled:opacity-40"
          >
            Sacuvaj izmene
          </button>
        </form>
      </SheetContent>
    </Sheet>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid min-w-0 gap-2 text-[10px] uppercase tracking-[0.18em] text-[#6F8F72]">
      {label}
      {children}
    </label>
  );
}

