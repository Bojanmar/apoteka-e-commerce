"use client";

import { useActionState, useMemo, useState, type ReactNode } from "react";
import { updateProductMetadata } from "@/app/admin/actions";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { categories } from "@/data/categories";
import type { AdminProduct } from "@/lib/catalog";

const priceFormatter = new Intl.NumberFormat("sr-RS");
const MAX_PRODUCT_IMAGE_SIZE = 1.5 * 1024 * 1024;
const SALE_CATEGORY_NAMES = new Set(["akcija", "akcije"]);
const ALLOWED_PRODUCT_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"]);

export type OldSiteImage = {
  name: string;
  url: string;
  size: number;
  updatedAt: string | null;
};

function dateTimeLocal(value: string | null | undefined) {
  return value ? value.slice(0, 16) : "";
}

function formatImageSize(bytes: number) {
  if (!bytes) return "-";
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${Math.round((bytes / 1024 / 1024) * 10) / 10} MB`;
}

function imageLabel(name: string) {
  return name
    .replace(/^old-site\//, "")
    .replace(/\.(jpe?g|png|webp|gif|avif)$/i, "")
    .replace(/^\d+-/, "")
    .replace(/-/g, " ");
}

function validateProductImage(file: File | undefined) {
  if (!file) return "";
  if (file.size > MAX_PRODUCT_IMAGE_SIZE) return "Slika je prevelika. Maksimalna velicina za upload kroz admin panel je 1.5 MB.";
  if (!ALLOWED_PRODUCT_IMAGE_TYPES.has(file.type)) return "Dozvoljeni formati slika su JPG, PNG, WEBP, GIF i AVIF.";
  return "";
}

export function AdminProductEditDrawer({
  product,
  disabled,
  oldSiteImages,
  allCategories,
}: {
  product: AdminProduct;
  disabled: boolean;
  oldSiteImages: OldSiteImage[];
  allCategories: string[];
}) {
  const metadata = product.metadata;
  const activeCategory = metadata?.featured_section || "";
  const [actionState, formAction, isPending] = useActionState(updateProductMetadata, undefined);
  const [imageUrl, setImageUrl] = useState(metadata?.custom_image_url ?? "");
  const [imageQuery, setImageQuery] = useState("");
  const [selectedFileName, setSelectedFileName] = useState("");
  const [selectedFileError, setSelectedFileError] = useState("");
  const [usePhabisPriceAsSale, setUsePhabisPriceAsSale] = useState(
    Boolean(metadata?.is_on_sale && metadata?.sale_price && Number(metadata.sale_price) === Number(product.price) && metadata?.webshop_price && Number(metadata.webshop_price) > Number(product.price))
  );
  const [useWebshopPriceOverride, setUseWebshopPriceOverride] = useState(metadata?.webshop_price !== null && metadata?.webshop_price !== undefined);
  const [webshopPrice, setWebshopPrice] = useState(metadata?.webshop_price ? String(metadata.webshop_price) : "");
  const [salePrice, setSalePrice] = useState(metadata?.sale_price && !usePhabisPriceAsSale ? String(metadata.sale_price) : "");
  const categoryOptions = useMemo(
    () => {
      const staticCategories = categories.flatMap((category) => [category.name, ...(category.subcategories ?? [])]);
      return Array.from(
        new Set(
          [...allCategories, ...staticCategories, activeCategory, product.category]
            .map((category) => (category ?? "").trim().replace(/\s+/g, " "))
            .filter((category) => category && !SALE_CATEGORY_NAMES.has(category.toLowerCase()))
        )
      ).sort((a, b) => a.localeCompare(b, "sr"));
    },
    [activeCategory, allCategories, product.category]
  );
  const filteredImages = useMemo(() => {
    const query = imageQuery.trim().toLowerCase();
    if (!query) return oldSiteImages.slice(0, 60);

    const tokens = query
      .split(/\s+/)
      .map((token) => token.trim())
      .filter(Boolean);

    return oldSiteImages
      .filter((image) => {
        const label = imageLabel(image.name).toLowerCase();
        return tokens.every((token) => label.includes(token));
      })
      .slice(0, 60);
  }, [imageQuery, oldSiteImages]);
  const displayedImages = filteredImages.length ? filteredImages : oldSiteImages.slice(0, 60);
  const numericWebshopPrice = Number(webshopPrice.replace(",", "."));
  const regularWebshopPrice =
    useWebshopPriceOverride && Number.isFinite(numericWebshopPrice) && numericWebshopPrice > 0 ? numericWebshopPrice : product.price;
  const numericSalePrice = usePhabisPriceAsSale ? product.price : Number(salePrice.replace(",", "."));
  const saleSavings =
    Number.isFinite(numericSalePrice) && numericSalePrice > 0 && numericSalePrice < regularWebshopPrice
      ? regularWebshopPrice - numericSalePrice
      : 0;

  return (
    <Sheet>
      <SheetTrigger className="inline-flex h-10 items-center justify-center border border-[#D7C9B7] px-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1F2A44] transition hover:border-[#6F8F72] hover:text-[#6F8F72]">
        Izmeni
      </SheetTrigger>
      <SheetContent
        side="right"
        className="z-[220] w-[96vw] max-w-none overflow-y-auto overflow-x-hidden border-l border-[#D7C9B7] bg-[#FBF8F4] px-5 py-8 text-[#1F2A44] sm:!max-w-[1120px] sm:px-8"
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

        <form
          action={formAction}
          encType="multipart/form-data"
          onSubmit={(event) => {
            const fileInput = event.currentTarget.elements.namedItem("productImage") as HTMLInputElement | null;
            const file = fileInput?.files?.[0];
            const error = validateProductImage(file);

            setSelectedFileName(file?.name ?? "");
            setSelectedFileError(error);
            if (error) event.preventDefault();
          }}
          className="mt-8 grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_360px]"
        >
          <input type="hidden" name="productId" value={product.id} />
          <input type="hidden" name="visibilityMode" value="webshop" />

          <div className="grid min-w-0 gap-4">
            <Field label="Naziv za webshop">
              <input name="customTitle" defaultValue={metadata?.custom_title ?? ""} placeholder={product.name} className="admin-input" />
            </Field>

            <Field label="Opis za webshop">
              <textarea
                name="customDescription"
                defaultValue={metadata?.custom_description ?? ""}
                placeholder="Opis koji se prikazuje na sajtu"
                className="min-h-28 resize-y border border-[#ECE6DD] bg-transparent px-3 py-3 text-sm leading-6 outline-none focus:border-[#1F2A44]"
              />
            </Field>

            <div className="grid min-w-0 gap-4 md:grid-cols-3">
              <Field label="Proizvođač za webshop">
                <input
                  name="customManufacturer"
                  defaultValue={metadata?.custom_manufacturer ?? ""}
                  placeholder={product.manufacturer ?? "Nije unet u Phabisu"}
                  className="admin-input"
                />
              </Field>
              <Field label="Phabis proizvođač">
                <input value={product.manufacturer ?? ""} readOnly className="admin-input opacity-70" />
              </Field>
              <Field label="Zemlja porekla / uvoznik">
                <input value={[product.country_origin, product.importer].filter(Boolean).join(" / ")} readOnly className="admin-input opacity-70" />
              </Field>
            </div>

            <div className="grid min-w-0 gap-4 md:grid-cols-[1.4fr_0.6fr]">
              <Field label="Webshop kategorija">
                <input
                  name="featuredSection"
                  defaultValue={activeCategory}
                  list={`webshop-categories-${product.id}`}
                  placeholder="Kucajte ili izaberite kategoriju"
                  className="admin-input"
                />
                <datalist id={`webshop-categories-${product.id}`}>
                  {categoryOptions.map((category) => (
                    <option key={category} value={category} />
                  ))}
                </datalist>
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
                <input
                  name="customImageUrl"
                  value={imageUrl}
                  onChange={(event) => setImageUrl(event.target.value)}
                  placeholder="URL iz product-images bucket-a"
                  className="admin-input"
                />
              </Field>
              <label className="grid cursor-pointer content-end gap-2 text-[10px] uppercase tracking-[0.18em] text-[#6F8F72]">
                Upload slike
                <span className="grid min-h-11 place-items-center border border-dashed border-[#D7C9B7] px-3 py-2 text-center text-[#6D665B]">
                  {selectedFileName || "Izaberi sliku"}
                </span>
                <input
                  name="productImage"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                  className="sr-only"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    setSelectedFileName(file?.name ?? "");
                    setSelectedFileError(validateProductImage(file));
                  }}
                />
                <span className="text-[11px] normal-case leading-4 tracking-normal text-[#6D665B]">JPG, PNG, WEBP, GIF ili AVIF do 1.5 MB.</span>
              </label>
            </div>
            {selectedFileError ? (
              <p className="border border-[#D7C9B7] bg-[#FFF8E8] px-3 py-2 text-sm leading-5 text-[#8A4B3B]">{selectedFileError}</p>
            ) : null}
            {actionState?.error ? (
              <p className="border border-[#D7C9B7] bg-[#FFF8E8] px-3 py-2 text-sm leading-5 text-[#8A4B3B]">{actionState.error}</p>
            ) : null}

            <div className="min-w-0 border border-[#ECE6DD] p-4">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#6F8F72]">Cene</p>
              <div className="mt-4 grid min-w-0 gap-4 md:grid-cols-[140px_1fr]">
                <div className="border border-[#ECE6DD] px-3 py-2 text-sm">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#6F8F72]">Phabis cena</p>
                  <p className="mt-1 text-lg">{priceFormatter.format(product.price)} RSD</p>
                </div>
                <div className="grid min-w-0 gap-3">
                  <label className="flex items-start gap-2 border border-[#ECE6DD] bg-[#FDFCF8] px-3 py-3 text-sm text-[#1F2A44]">
                    <input
                      name="useWebshopPriceOverride"
                      type="checkbox"
                      checked={useWebshopPriceOverride}
                      onChange={(event) => setUseWebshopPriceOverride(event.target.checked)}
                    />
                    <span>
                      Koristi ručnu webshop cenu
                      <span className="mt-1 block text-xs leading-5 text-[#6D665B]">
                        Isključite ovo pravilo da webshop odmah ponovo koristi aktuelnu Phabis cenu.
                      </span>
                    </span>
                  </label>
                  <Field label="Ručna webshop cena">
                    <input
                      name="webshopPrice"
                      value={webshopPrice}
                      onChange={(event) => setWebshopPrice(event.target.value)}
                      placeholder={usePhabisPriceAsSale ? "Unesite redovnu cenu, npr. 1200" : `Phabis cena: ${product.price}`}
                      disabled={!useWebshopPriceOverride}
                      className="admin-input"
                    />
                  </Field>
                  <label className="flex items-start gap-2 border border-[#ECE6DD] bg-[#FDFCF8] px-3 py-3 text-sm text-[#1F2A44]">
                    <input
                      name="usePhabisPriceAsSale"
                      type="checkbox"
                      checked={usePhabisPriceAsSale}
                      onChange={(event) => {
                        setUsePhabisPriceAsSale(event.target.checked);
                        if (event.target.checked) setUseWebshopPriceOverride(true);
                      }}
                    />
                    <span>
                      Phabis cena je akcijska cena
                      <span className="mt-1 block text-xs leading-5 text-[#6D665B]">
                        Ako je Phabis cena trenutna akcija, uključite ovo i u polje iznad unesite redovnu cenu.
                      </span>
                    </span>
                  </label>
                  <input type="hidden" name="phabisSalePrice" value={product.price} />
                  <Field label="Webshop akcijska cena">
                    <input
                      name="salePrice"
                      value={salePrice}
                      onChange={(event) => setSalePrice(event.target.value)}
                      placeholder={usePhabisPriceAsSale ? `${product.price}` : "npr. 990"}
                      disabled={usePhabisPriceAsSale}
                      className="admin-input"
                    />
                  </Field>
                  <div className="border border-[#ECE6DD] bg-[#FDFCF8] px-3 py-2 text-sm text-[#1F2A44]">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#6F8F72]">Usteda na webshopu</p>
                    <p className="mt-1">{saleSavings ? `${priceFormatter.format(saleSavings)} RSD` : "-"}</p>
                  </div>
                  <label className="flex items-center gap-2 text-sm text-[#1F2A44]">
                    <input name="isOnSale" type="checkbox" defaultChecked={metadata?.is_on_sale} />
                    Akcija uključena (oznaka se računa automatski)
                  </label>
                </div>
              </div>
              <div className="mt-4 grid min-w-0 gap-4 md:grid-cols-2">
                <Field label="Akcija pocinje">
                  <input name="saleStartDate" type="datetime-local" defaultValue={dateTimeLocal(metadata?.sale_start_date)} className="admin-input" />
                </Field>
                <Field label="Akcija se završava">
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
                Najprodavaniji proizvod
              </label>
              <span className="text-[#6D665B]">{product.is_active ? "Phabis aktivan" : "Phabis neaktivan"}</span>
            </div>

            <button
              disabled={disabled || isPending || Boolean(selectedFileError)}
              className="mt-2 h-12 bg-[#1F2A44] text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#C79A3B] disabled:opacity-40"
            >
              {isPending ? "Cuvanje..." : "Sacuvaj izmene"}
            </button>
          </div>

          <aside className="min-w-0 border border-[#ECE6DD] bg-[#FDFCF8] p-4 lg:sticky lg:top-0 lg:self-start">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#6F8F72]">Storage slike</p>
                <p className="mt-1 text-sm text-[#6D665B]">{oldSiteImages.length} slika iz starog sajta</p>
              </div>
              {imageUrl ? (
                <button type="button" onClick={() => setImageUrl("")} className="text-[10px] uppercase tracking-[0.16em] text-[#8A4B3B]">
                  Ukloni
                </button>
              ) : null}
            </div>

            <div className="mt-4 overflow-hidden border border-[#ECE6DD] bg-[#F3EDE3]">
              {imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={imageUrl} alt="Izabrana slika" className="h-52 w-full object-contain p-4" />
              ) : (
                <div className="grid h-52 place-items-center text-[10px] uppercase tracking-[0.18em] text-[#6D665B]">Nema izabrane slike</div>
              )}
            </div>

            <label className="mt-4 grid gap-2 text-[10px] uppercase tracking-[0.18em] text-[#6F8F72]">
              Pretraga slika
              <input
                value={imageQuery}
                onChange={(event) => setImageQuery(event.target.value)}
                placeholder="Pretraži po nazivu stare slike, npr. dietpharm"
                className="h-11 border border-[#ECE6DD] bg-transparent px-3 text-sm normal-case tracking-normal text-[#1F2A44] outline-none focus:border-[#1F2A44]"
              />
            </label>
            {imageQuery && !filteredImages.length ? (
              <p className="mt-3 border border-dashed border-[#D7C9B7] p-3 text-sm leading-6 text-[#6D665B]">
                Nema tacnog pogotka za ovu pretragu. Prikazujem prve slike iz biblioteke.
              </p>
            ) : null}

            <div className="mt-4 max-h-[520px] overflow-y-auto pr-1">
              <div className="grid gap-3">
                {displayedImages.map((image) => {
                  const selected = image.url === imageUrl;

                  return (
                    <button
                      key={image.name}
                      type="button"
                      onClick={() => setImageUrl(image.url)}
                      className={`grid grid-cols-[72px_1fr] gap-3 border p-2 text-left transition ${
                        selected ? "border-[#C79A3B] bg-[#FFF8E8]" : "border-[#ECE6DD] hover:border-[#6F8F72]"
                      }`}
                    >
                      <span className="block h-20 overflow-hidden bg-[#F3EDE3]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={image.url} alt={imageLabel(image.name)} className="h-full w-full object-contain p-1.5" />
                      </span>
                      <span className="min-w-0 py-1">
                        <span className="line-clamp-2 text-sm leading-5 text-[#1F2A44]">{imageLabel(image.name)}</span>
                        <span className="mt-2 block text-[10px] uppercase tracking-[0.14em] text-[#6D665B]">{formatImageSize(image.size)}</span>
                      </span>
                    </button>
                  );
                })}
                {!displayedImages.length ? (
                  <p className="border border-dashed border-[#D7C9B7] p-4 text-sm leading-6 text-[#6D665B]">Nema slika za ovu pretragu.</p>
                ) : null}
              </div>
            </div>
          </aside>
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
