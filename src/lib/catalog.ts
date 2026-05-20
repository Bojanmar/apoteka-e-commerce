import type { Product } from "@/types";
import { products as mockProducts } from "@/data/products";
import { getPostgresClient, getPostgresStatus } from "@/lib/postgres";
import { getSupabaseAdminKey, getSupabaseAdminStatus, isSupabaseConfigured } from "@/lib/supabase-admin";

type ProductRow = {
  id: string;
  phabis_id: string | null;
  sku: string | null;
  barcode: string | null;
  slug: string;
  name: string;
  description: string | null;
  category: string | null;
  manufacturer: string | null;
  price: number;
  stock: number;
  image_url: string | null;
  is_active: boolean;
  last_synced_at: string | null;
};

type MetadataRow = {
  product_id: string;
  custom_title: string | null;
  custom_description: string | null;
  seo_title: string | null;
  seo_description: string | null;
  custom_image_url: string | null;
  badge: string | null;
  is_featured: boolean;
  featured_section: string | null;
  sort_order: number | null;
  is_hidden: boolean;
  is_on_sale: boolean;
  sale_price: number | null;
  sale_start_date: string | null;
  sale_end_date: string | null;
};

export type AdminProduct = ProductRow & {
  metadata?: MetadataRow;
};

export type AdminProductsResult = {
  products: AdminProduct[];
  status: ReturnType<typeof getSupabaseAdminStatus>;
  postgresStatus: ReturnType<typeof getPostgresStatus>;
  error: string | null;
  metadataError: string | null;
};

function isSaleActive(metadata?: MetadataRow) {
  if (!metadata?.is_on_sale || !metadata.sale_price) return false;
  const now = Date.now();
  const starts = metadata.sale_start_date ? Date.parse(metadata.sale_start_date) : null;
  const ends = metadata.sale_end_date ? Date.parse(metadata.sale_end_date) : null;

  return (!starts || starts <= now) && (!ends || ends >= now);
}

function mapRowToProduct(row: AdminProduct): Product {
  const metadata = row.metadata;
  const hasSale = isSaleActive(metadata);
  const title = metadata?.custom_title || row.name;
  const description = metadata?.custom_description || row.description || "";
  const price = hasSale ? metadata!.sale_price! : row.price;

  return {
    id: row.id,
    slug: row.slug,
    name: title,
    brand: row.manufacturer || "Apotekar",
    category: row.category || "APOTEKA",
    description,
    price,
    oldPrice: hasSale ? row.price : undefined,
    discount: metadata?.badge || undefined,
    available: row.is_active && row.stock > 0,
    imageTone: "from-emerald-50 to-teal-100",
    image: metadata?.custom_image_url || row.image_url || undefined,
    tags: [],
    usage: "Koristiti prema uputstvu proizvođača ili savetu farmaceuta.",
    notes: "Za dodatne informacije obratite se farmaceutu.",
  };
}

export async function getAdminProducts(): Promise<AdminProduct[]> {
  const result = await getAdminProductsResult();
  return result.products;
}

function getMockAdminProducts(): AdminProduct[] {
  return mockProducts.map((product) => ({
    id: product.id,
    phabis_id: null,
    sku: product.id,
    barcode: null,
    slug: product.slug,
    name: product.name,
    description: product.description,
    category: product.category,
    manufacturer: product.brand,
    price: product.price,
    stock: product.available ? 10 : 0,
    image_url: product.image ?? null,
    is_active: product.available,
    last_synced_at: null,
  }));
}

async function fetchSupabaseTable<T>(table: string, query = "select=*") {
  const status = getSupabaseAdminStatus();
  const key = getSupabaseAdminKey();
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;

  if (!status.hasUrl || !key || !baseUrl) {
    return { data: null as T[] | null, error: "Supabase URL ili admin key nije postavljen." };
  }

  const response = await fetch(`${baseUrl.replace(/\/$/, "")}/rest/v1/${table}?${query}`, {
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await response.text();
    return { data: null as T[] | null, error: `${response.status} ${response.statusText}: ${body.slice(0, 300)}` };
  }

  return { data: (await response.json()) as T[], error: null };
}

export async function getAdminProductsResult(): Promise<AdminProductsResult> {
  const status = getSupabaseAdminStatus();
  const postgresStatus = getPostgresStatus();
  const sql = getPostgresClient();

  if (sql) {
    try {
      const [rows, metadataRows] = await Promise.all([
        sql<ProductRow[]>`select * from products order by name asc`,
        sql<MetadataRow[]>`select * from product_ecommerce_metadata`,
      ]);
      const metadataByProductId = new Map(metadataRows.map((row) => [row.product_id, row as MetadataRow]));

      return {
        products: rows.map((row) => ({
          ...row,
          metadata: metadataByProductId.get(row.id),
        })),
        status,
        postgresStatus,
        error: null,
        metadataError: null,
      };
    } catch (error) {
      console.error("Failed to load admin products through Postgres", error);
      return {
        products: [],
        status,
        postgresStatus,
        error: `Postgres error: ${error instanceof Error ? error.message : String(error)}`,
        metadataError: null,
      };
    }
  }

  if (!isSupabaseConfigured()) {
    return {
      products: getMockAdminProducts(),
      status,
      postgresStatus,
      error: "Supabase admin key nije konfigurisan, prikazuje se mock fallback.",
      metadataError: null,
    };
  }

  const [productsResponse, metadataResponse] = await Promise.all([
    fetchSupabaseTable<ProductRow>("products", "select=*&order=name.asc"),
    fetchSupabaseTable<MetadataRow>("product_ecommerce_metadata", "select=*"),
  ]);

  const rows = productsResponse.data;
  const metadataRows = metadataResponse.data;

  if (productsResponse.error || !rows) {
    console.error("Failed to load admin products", productsResponse.error);
    return {
      products: [],
      status,
      postgresStatus,
      error: productsResponse.error || "Supabase products upit nije vratio podatke.",
      metadataError: metadataResponse.error,
    };
  }

  if (metadataResponse.error) {
    console.error("Failed to load product ecommerce metadata", metadataResponse.error);
  }

  const metadataByProductId = new Map((metadataRows ?? []).map((row) => [row.product_id, row as MetadataRow]));

  return {
    products: rows.map((row) => ({
      ...row,
      metadata: metadataByProductId.get(row.id),
    })),
    status,
    postgresStatus,
    error: null,
    metadataError: metadataResponse.error,
  };
}

export async function getCatalogProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured()) return mockProducts;

  const adminProducts = await getAdminProducts();
  const products = adminProducts
    .filter((product) => product.is_active && !product.metadata?.is_hidden)
    .sort((a, b) => (a.metadata?.sort_order ?? 0) - (b.metadata?.sort_order ?? 0))
    .map(mapRowToProduct);

  return products.length ? products : mockProducts;
}

export async function getCatalogProductBySlug(slug: string) {
  const products = await getCatalogProducts();
  return products.find((product) => product.slug === slug);
}
