"use server";

import { redirect } from "next/navigation";
import { clearAdminSession, isPasswordValid, setAdminSession } from "@/lib/admin-auth";
import { getPostgresClient } from "@/lib/postgres";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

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

export async function updateProductMetadata(formData: FormData) {
  const sql = getPostgresClient();
  const supabase = getSupabaseAdmin();
  const productId = String(formData.get("productId") ?? "");

  if (!productId) return;

  const payload = {
    productId,
    customTitle: String(formData.get("customTitle") ?? "") || null,
    customDescription: String(formData.get("customDescription") ?? "") || null,
    seoTitle: String(formData.get("seoTitle") ?? "") || null,
    seoDescription: String(formData.get("seoDescription") ?? "") || null,
    customImageUrl: String(formData.get("customImageUrl") ?? "") || null,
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
