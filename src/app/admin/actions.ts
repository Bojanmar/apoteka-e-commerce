"use server";

import { headers } from "next/headers";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import {
  clearAdminLoginFailures,
  clearAdminSession,
  isAdminLoginLocked,
  isPasswordValid,
  recordAdminLoginFailure,
  requireAdmin,
  setAdminSession,
} from "@/lib/admin-auth";
import { setActiveCatalogSource, type CatalogSource } from "@/lib/catalog-settings";
import { runPhabisSync } from "@/lib/phabis-sync";
import { getPostgresClient } from "@/lib/postgres";
import { getSupabaseAdmin, getSupabaseAdminKey, getSupabaseUrl } from "@/lib/supabase-admin";

const PRODUCT_IMAGE_BUCKET = "product-images";
const CATALOG_CACHE_TAG = "catalog";
const MAX_PRODUCT_IMAGE_SIZE = 1.5 * 1024 * 1024;
const ALLOWED_PRODUCT_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"]);
const ALLOWED_ORDER_STATUSES = new Set([
  "new",
  "confirmed",
  "processing",
  "packed",
  "ready",
  "sent",
  "shipped",
  "completed",
  "cancelled",
]);

export async function loginAdmin(_previousState: { error?: string } | undefined, formData: FormData) {
  const identifier = getRequestIdentifier(await headers());
  const password = String(formData.get("password") ?? "");

  if (isAdminLoginLocked(identifier)) {
    return { error: "Previse pokusaja. Sacekajte nekoliko minuta pa pokusajte ponovo." };
  }

  if (!isPasswordValid(password)) {
    recordAdminLoginFailure(identifier);
    return { error: "Pogresna admin lozinka ili admin nije konfigurisan." };
  }

  clearAdminLoginFailures(identifier);
  await setAdminSession();
  redirect("/admin");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}

function getRequestIdentifier(headersList: Headers) {
  return (
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headersList.get("x-real-ip") ||
    headersList.get("cf-connecting-ip") ||
    "unknown"
  );
}

function sanitizeFileName(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function normalizeCustomImageUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/")) return trimmed;

  const supabaseUrl = getSupabaseUrl().replace(/\/$/, "");
  const allowedPrefix = `${supabaseUrl}/storage/v1/object/public/${PRODUCT_IMAGE_BUCKET}/`;
  if (supabaseUrl && trimmed.startsWith(allowedPrefix)) return trimmed;
  if (trimmed.startsWith("https://apotekar-online.rs/wp-content/uploads/")) return trimmed;

  throw new Error("Custom image URL mora biti lokalna putanja, URL slike iz product-images bucket-a ili URL slike sa apotekar-online.rs.");
}

function wait(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function isRetryableUploadStatus(status: number) {
  return status === 408 || status === 429 || status >= 500;
}

async function uploadProductImage(productId: string, file: File) {
  const supabaseUrl = getSupabaseUrl();
  const key = getSupabaseAdminKey();

  if (!supabaseUrl || !key || !file.size) return null;
  if (file.size > MAX_PRODUCT_IMAGE_SIZE) {
    throw new Error("Slika je prevelika. Maksimalna dozvoljena velicina za upload kroz admin panel je 1.5 MB.");
  }
  if (!ALLOWED_PRODUCT_IMAGE_TYPES.has(file.type)) {
    throw new Error("Dozvoljeni formati slika su JPG, PNG, WEBP, GIF i AVIF.");
  }

  const safeName = sanitizeFileName(file.name || "product-image");
  const path = `${productId}/${Date.now()}-${safeName}`;
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  const uploadUrl = `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/${PRODUCT_IMAGE_BUCKET}/${encodedPath}`;
  let lastError = "";

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const response = await fetch(uploadUrl, {
        method: "POST",
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          "Content-Type": file.type,
          "x-upsert": "true",
        },
        body: file,
      });

      if (response.ok) {
        return `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/${PRODUCT_IMAGE_BUCKET}/${encodedPath}`;
      }

      const body = await response.text();
      lastError = `${response.status} ${body.slice(0, 180)}`;
      if (attempt < 2 && isRetryableUploadStatus(response.status)) {
        await wait(600);
        continue;
      }
      break;
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
      if (attempt < 2) {
        await wait(600);
        continue;
      }
    }
  }

  throw new Error(`Upload slike trenutno nije uspeo. Pokusajte ponovo za par sekundi. Detalj: ${lastError}`);
}

export type ProductMetadataActionState = {
  error?: string;
};

function numberOrNull(value: FormDataEntryValue | null) {
  if (value === null || String(value).trim() === "") return null;
  const parsed = Number(String(value).replace(",", "."));
  if (!Number.isFinite(parsed) || parsed < 0) return null;
  return parsed;
}

export async function updateProductMetadata(_previousState: ProductMetadataActionState | undefined, formData: FormData): Promise<ProductMetadataActionState> {
  await requireAdmin();

  const sql = getPostgresClient();
  const supabase = getSupabaseAdmin();
  const productId = String(formData.get("productId") ?? "");

  if (!productId) return { error: "Nedostaje ID proizvoda. Osvezite admin stranicu i pokusajte ponovo." };

  const imageFile = formData.get("productImage");
  let uploadedImageUrl: string | null = null;

  if (imageFile instanceof File && imageFile.size > 0) {
    try {
      uploadedImageUrl = await uploadProductImage(productId, imageFile);
    } catch (error) {
      return { error: error instanceof Error ? error.message : "Upload slike nije uspeo." };
    }
  }

  const payload = {
    productId,
    customTitle: String(formData.get("customTitle") ?? "") || null,
    customDescription: String(formData.get("customDescription") ?? "") || null,
    customManufacturer: String(formData.get("customManufacturer") ?? "") || null,
    seoTitle: String(formData.get("seoTitle") ?? "") || null,
    seoDescription: String(formData.get("seoDescription") ?? "") || null,
    customImageUrl: uploadedImageUrl,
    isFeatured: formData.get("isFeatured") === "on",
    featuredSection: String(formData.get("featuredSection") ?? "") || null,
    sortOrder: Number(formData.get("sortOrder") ?? 0) || 0,
    isHidden:
      formData.get("visibilityMode") === "webshop"
        ? formData.get("isWebshopVisible") !== "on"
        : formData.get("isHidden") === "on",
    isOnSale: formData.get("isOnSale") === "on",
    webshopPrice: formData.get("useWebshopPriceOverride") === "on" ? numberOrNull(formData.get("webshopPrice")) : null,
    salePrice:
      formData.get("usePhabisPriceAsSale") === "on"
        ? numberOrNull(formData.get("phabisSalePrice"))
        : numberOrNull(formData.get("salePrice")),
    saleStartDate: String(formData.get("saleStartDate") ?? "") || null,
    saleEndDate: String(formData.get("saleEndDate") ?? "") || null,
  };

  try {
    payload.customImageUrl = uploadedImageUrl || normalizeCustomImageUrl(String(formData.get("customImageUrl") ?? ""));
  } catch (error) {
    return { error: error instanceof Error ? error.message : "URL slike nije validan." };
  }

  const effectiveRegularPrice = payload.webshopPrice ?? Number(formData.get("phabisSalePrice") ?? 0);
  if (payload.isOnSale && (!payload.salePrice || payload.salePrice <= 0)) {
    return { error: "Za akciju morate uneti akcijsku cenu ili ukljuciti opciju da je Phabis cena akcijska cena." };
  }
  if (payload.isOnSale && payload.salePrice && effectiveRegularPrice > 0 && payload.salePrice >= effectiveRegularPrice) {
    return { error: "Akcijska cena mora biti manja od redovne webshop cene da bi se proizvod prikazao u akcijama." };
  }

  if (sql) {
    try {
      await sql`
      insert into product_ecommerce_metadata (
        product_id,
        custom_title,
        custom_description,
        custom_manufacturer,
        seo_title,
        seo_description,
        custom_image_url,
        is_featured,
        featured_section,
        sort_order,
        is_hidden,
        webshop_price,
        is_on_sale,
        sale_price,
        sale_source,
        sale_start_date,
        sale_end_date,
        updated_at
      )
      values (
        ${payload.productId},
        ${payload.customTitle},
        ${payload.customDescription},
        ${payload.customManufacturer},
        ${payload.seoTitle},
        ${payload.seoDescription},
        ${payload.customImageUrl},
        ${payload.isFeatured},
        ${payload.featuredSection},
        ${payload.sortOrder},
        ${payload.isHidden},
        ${payload.webshopPrice},
        ${payload.isOnSale},
        ${payload.salePrice},
        ${"manual"},
        ${payload.saleStartDate},
        ${payload.saleEndDate},
        now()
      )
      on conflict (product_id) do update set
        custom_title = excluded.custom_title,
        custom_description = excluded.custom_description,
        custom_manufacturer = excluded.custom_manufacturer,
        seo_title = excluded.seo_title,
        seo_description = excluded.seo_description,
        custom_image_url = excluded.custom_image_url,
        is_featured = excluded.is_featured,
        featured_section = excluded.featured_section,
        sort_order = excluded.sort_order,
        is_hidden = excluded.is_hidden,
        webshop_price = excluded.webshop_price,
        is_on_sale = excluded.is_on_sale,
        sale_price = excluded.sale_price,
        sale_source = excluded.sale_source,
        sale_start_date = excluded.sale_start_date,
        sale_end_date = excluded.sale_end_date,
        updated_at = now()
    `;
    } catch (error) {
      return { error: `Cuvanje proizvoda nije uspelo: ${error instanceof Error ? error.message : String(error)}` };
    }
    updateTag(CATALOG_CACHE_TAG);
    redirect("/admin/products");
  }

  if (!supabase) return { error: "Supabase admin konekcija nije podesena." };

  const { error } = await supabase.from("product_ecommerce_metadata").upsert({
    product_id: payload.productId,
    custom_title: payload.customTitle,
    custom_description: payload.customDescription,
    custom_manufacturer: payload.customManufacturer,
    seo_title: payload.seoTitle,
    seo_description: payload.seoDescription,
    custom_image_url: payload.customImageUrl,
    is_featured: payload.isFeatured,
    featured_section: payload.featuredSection,
    sort_order: payload.sortOrder,
    is_hidden: payload.isHidden,
    webshop_price: payload.webshopPrice,
    is_on_sale: payload.isOnSale,
    sale_price: payload.salePrice,
    sale_source: "manual",
    sale_start_date: payload.saleStartDate,
    sale_end_date: payload.saleEndDate,
    updated_at: new Date().toISOString(),
  });

  if (error) return { error: `Cuvanje proizvoda nije uspelo: ${error.message}` };

  updateTag(CATALOG_CACHE_TAG);
  redirect("/admin/products");
}

export async function updateOrderStatus(formData: FormData) {
  await requireAdmin();

  const supabase = getSupabaseAdmin();
  const orderId = String(formData.get("orderId") ?? "");
  const status = String(formData.get("status") ?? "new");
  const returnTo = String(formData.get("returnTo") ?? "/admin/orders");

  if (!supabase || !orderId || !ALLOWED_ORDER_STATUSES.has(status)) return;

  await supabase.from("orders").update({ status, updated_at: new Date().toISOString() }).eq("id", orderId);
  redirect(returnTo.startsWith("/admin/orders") ? returnTo : "/admin/orders");
}

export async function triggerPhabisSync() {
  await requireAdmin();

  await runPhabisSync();
  updateTag(CATALOG_CACHE_TAG);
  redirect("/admin/sync");
}

export async function updateCatalogSettings(formData: FormData) {
  await requireAdmin();

  const source = String(formData.get("activeSource") ?? "phabis") as CatalogSource;
  await setActiveCatalogSource(source);
  updateTag(CATALOG_CACHE_TAG);
  redirect("/admin/settings");
}
