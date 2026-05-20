"use server";

import { redirect } from "next/navigation";
import { clearAdminSession, isPasswordValid, setAdminSession } from "@/lib/admin-auth";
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
  const supabase = getSupabaseAdmin();
  const productId = String(formData.get("productId") ?? "");

  if (!supabase || !productId) return;

  await supabase.from("product_ecommerce_metadata").upsert({
    product_id: productId,
    custom_title: String(formData.get("customTitle") ?? "") || null,
    custom_description: String(formData.get("customDescription") ?? "") || null,
    seo_title: String(formData.get("seoTitle") ?? "") || null,
    seo_description: String(formData.get("seoDescription") ?? "") || null,
    custom_image_url: String(formData.get("customImageUrl") ?? "") || null,
    badge: String(formData.get("badge") ?? "") || null,
    is_featured: formData.get("isFeatured") === "on",
    featured_section: String(formData.get("featuredSection") ?? "") || null,
    sort_order: Number(formData.get("sortOrder") ?? 0),
    is_hidden: formData.get("isHidden") === "on",
    is_on_sale: formData.get("isOnSale") === "on",
    sale_price: formData.get("salePrice") ? Number(formData.get("salePrice")) : null,
    sale_start_date: String(formData.get("saleStartDate") ?? "") || null,
    sale_end_date: String(formData.get("saleEndDate") ?? "") || null,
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
