"use server";

import { redirect } from "next/navigation";
import { clearAdminSession, isPasswordValid, setAdminSession } from "@/lib/admin-auth";
import { getPostgresClient } from "@/lib/postgres";
import { getSupabaseAdmin, getSupabaseAdminKey, getSupabaseUrl } from "@/lib/supabase-admin";

const PRODUCT_IMAGE_BUCKET = "product-images";

export async function loginAdmin(_previousState: { error?: string } | undefined, formData: FormData) {
  const password = String(formData.get("password") ?? "");

  if (!isPasswordValid(password)) {
    return { error: "Pogrešna admin lozinka." };
  }

  await setAdminSession();
  redirect("/admin");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}

function sanitizeFileName(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

async function uploadProductImage(productId: string, file: File) {
  const supabaseUrl = getSupabaseUrl();
  const key = getSupabaseAdminKey();

  if (!supabaseUrl || !key || !file.size) return null;

  const safeName = sanitizeFileName(file.name || "product-image");
  const path = `${productId}/${Date.now()}-${safeName}`;
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  const uploadUrl = `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/${PRODUCT_IMAGE_BUCKET}/${encodedPath}`;
  const response = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": file.type || "application/octet-stream",
      "x-upsert": "true",
    },
    body: file,
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Storage upload failed: ${response.status} ${body.slice(0, 240)}`);
  }

  return `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/${PRODUCT_IMAGE_BUCKET}/${encodedPath}`;
}

export async function updateProductMetadata(formData: FormData) {
  const sql = getPostgresClient();
  const supabase = getSupabaseAdmin();
  const productId = String(formData.get("productId") ?? "");

  if (!productId) return;

  const imageFile = formData.get("productImage");
  let uploadedImageUrl: string | null = null;

  if (imageFile instanceof File && imageFile.size > 0) {
    uploadedImageUrl = await uploadProductImage(productId, imageFile);
  }

  const payload = {
    productId,
    customTitle: String(formData.get("customTitle") ?? "") || null,
    customDescription: String(formData.get("customDescription") ?? "") || null,
    seoTitle: String(formData.get("seoTitle") ?? "") || null,
    seoDescription: String(formData.get("seoDescription") ?? "") || null,
    customImageUrl: uploadedImageUrl || String(formData.get("customImageUrl") ?? "") || null,
    badge: String(formData.get("badge") ?? "") || null,
    isFeatured: formData.get("isFeatured") === "on",
    featuredSection: String(formData.get("featuredSection") ?? "") || null,
    sortOrder: Number(formData.get("sortOrder") ?? 0),
    isHidden: formData.get("isHidden") === "on",
    isOnSale: formData.get("isOnSale") === "on",
    salePrice: formData.get("salePrice") ? Number(formData.get("salePrice")) : null,
    saleStartDate: String(formData.get("saleStartDate") ?? "") || null,
    saleEndDate: String(formData.get("saleEndDate") ?? "") || null,
  };

  if (sql) {
    await sql`
      insert into product_ecommerce_metadata (
        product_id,
        custom_title,
        custom_description,
        seo_title,
        seo_description,
        custom_image_url,
        badge,
        is_featured,
        featured_section,
        sort_order,
        is_hidden,
        is_on_sale,
        sale_price,
        sale_start_date,
        sale_end_date,
        updated_at
      )
      values (
        ${payload.productId},
        ${payload.customTitle},
        ${payload.customDescription},
        ${payload.seoTitle},
        ${payload.seoDescription},
        ${payload.customImageUrl},
        ${payload.badge},
        ${payload.isFeatured},
        ${payload.featuredSection},
        ${payload.sortOrder},
        ${payload.isHidden},
        ${payload.isOnSale},
        ${payload.salePrice},
        ${payload.saleStartDate},
        ${payload.saleEndDate},
        now()
      )
      on conflict (product_id) do update set
        custom_title = excluded.custom_title,
        custom_description = excluded.custom_description,
        seo_title = excluded.seo_title,
        seo_description = excluded.seo_description,
        custom_image_url = excluded.custom_image_url,
        badge = excluded.badge,
        is_featured = excluded.is_featured,
        featured_section = excluded.featured_section,
        sort_order = excluded.sort_order,
        is_hidden = excluded.is_hidden,
        is_on_sale = excluded.is_on_sale,
        sale_price = excluded.sale_price,
        sale_start_date = excluded.sale_start_date,
        sale_end_date = excluded.sale_end_date,
        updated_at = now()
    `;
    redirect("/admin/products");
  }

  if (!supabase) return;

  await supabase.from("product_ecommerce_metadata").upsert({
    product_id: payload.productId,
    custom_title: payload.customTitle,
    custom_description: payload.customDescription,
    seo_title: payload.seoTitle,
    seo_description: payload.seoDescription,
    custom_image_url: payload.customImageUrl,
    badge: payload.badge,
    is_featured: payload.isFeatured,
    featured_section: payload.featuredSection,
    sort_order: payload.sortOrder,
    is_hidden: payload.isHidden,
    is_on_sale: payload.isOnSale,
    sale_price: payload.salePrice,
    sale_start_date: payload.saleStartDate,
    sale_end_date: payload.saleEndDate,
    updated_at: new Date().toISOString(),
  });

  redirect("/admin/products");
}

export async function updateOrderStatus(formData: FormData) {
  const supabase = getSupabaseAdmin();
  const orderId = String(formData.get("orderId") ?? "");
  const status = String(formData.get("status") ?? "new");

  if (!supabase || !orderId) return;

  await supabase.from("orders").update({ status, updated_at: new Date().toISOString() }).eq("id", orderId);
  redirect("/admin/orders");
}
