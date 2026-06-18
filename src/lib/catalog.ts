import type { Product } from "@/types";
import { unstable_cache } from "next/cache";
import { products as mockProducts } from "@/data/products";
import { getActiveCatalogSource, type CatalogSource } from "@/lib/catalog-settings";
import { getPostgresClient, getPostgresStatus } from "@/lib/postgres";
import { getSupabaseAdminKey, getSupabaseAdminStatus, isSupabaseConfigured } from "@/lib/supabase-admin";
import { KALBIOTIK_PRODUCT_ID } from "@/lib/kalbiotik";

type ProductRow = {
  id: string;
  source: CatalogSource | string | null;
  phabis_id: string | null;
  wp_id: string | null;
  sku: string | null;
  barcode: string | null;
  slug: string;
  name: string;
  description: string | null;
  category: string | null;
  manufacturer: string | null;
  country_origin: string | null;
  importer: string | null;
  price: number;
  stock: number;
  image_url: string | null;
  unit_price: string | null;
  phabis_article_type_code: number | null;
  is_active: boolean;
  last_synced_at: string | null;
};

type MetadataRow = {
  product_id: string;
  custom_title: string | null;
  custom_description: string | null;
  custom_manufacturer: string | null;
  seo_title: string | null;
  seo_description: string | null;
  custom_image_url: string | null;
  badge: string | null;
  is_featured: boolean;
  featured_section: string | null;
  sort_order: number | null;
  is_hidden: boolean;
  webshop_price: number | null;
  is_on_sale: boolean;
  sale_price: number | null;
  sale_source: string | null;
  sale_start_date: string | null;
  sale_end_date: string | null;
};

export type AdminProduct = ProductRow & {
  metadata?: MetadataRow;
};

export type AdminProductsResult = {
  products: AdminProduct[];
  total: number;
  categories: string[];
  page: number;
  pageSize: number;
  status: ReturnType<typeof getSupabaseAdminStatus>;
  postgresStatus: ReturnType<typeof getPostgresStatus>;
  error: string | null;
  metadataError: string | null;
};

export type AdminProductsQuery = {
  query?: string;
  category?: string;
  stock?: string;
  ecommerce?: string;
  source?: string;
  page?: number;
  pageSize?: number;
};

export type CatalogCategorySummary = {
  name: string;
  count: number;
};

type AdminProductJoinedRow = ProductRow & {
  total_count?: number | string;
  metadata_product_id: string | null;
  custom_title: string | null;
  custom_description: string | null;
  custom_manufacturer: string | null;
  seo_title: string | null;
  seo_description: string | null;
  custom_image_url: string | null;
  badge: string | null;
  is_featured: boolean | null;
  featured_section: string | null;
  sort_order: number | null;
  is_hidden: boolean | null;
  webshop_price: number | null;
  is_on_sale: boolean | null;
  sale_price: number | null;
  sale_source: string | null;
  sale_start_date: string | null;
  sale_end_date: string | null;
};

const CATALOG_CACHE_TAG = "catalog";

function isSaleActive(metadata?: MetadataRow) {
  if (!metadata?.is_on_sale || !metadata.sale_price || Number(metadata.sale_price) <= 0) return false;
  const now = Date.now();
  const starts = metadata.sale_start_date ? Date.parse(metadata.sale_start_date) : null;
  const ends = metadata.sale_end_date ? Date.parse(metadata.sale_end_date) : null;

  return (!starts || starts <= now) && (!ends || ends >= now);
}

function normalizeCategoryName(value: string | null | undefined) {
  return (value ?? "").replace(/\\+$/g, "").replace(/\s+/g, " ").trim();
}

function isCatalogSystemCategory(value: string | null | undefined) {
  const normalized = normalizeCategoryName(value).toLocaleUpperCase("sr-RS");
  return normalized === "AKCIJA" || normalized === "AKCIJE" || normalized === "NELEK" || normalized === "UNCATEGORIZED";
}

function mapRowToProduct(row: AdminProduct): Product {
  const metadata = row.metadata;
  const salePrice = Number(metadata?.sale_price ?? 0);
  const regularPrice = row.id === KALBIOTIK_PRODUCT_ID ? 590 : Number(metadata?.webshop_price ?? row.price);
  const hasSale = isSaleActive(metadata) && salePrice < regularPrice;
  const title = metadata?.custom_title || row.name;
  const category =
    row.id === KALBIOTIK_PRODUCT_ID
      ? "KALBIOTIK SB"
      : normalizeCategoryName(metadata?.featured_section || row.category) || "APOTEKA";
  const description = metadata?.custom_description || row.description || "";
  const price = hasSale ? salePrice : regularPrice;
  const saleSavings = hasSale ? Math.max(regularPrice - salePrice, 0) : 0;

  return {
    id: row.id,
    sku: row.sku || row.phabis_id || undefined,
    barcode: row.barcode || undefined,
    slug: row.slug,
    name: title,
    brand: row.id === KALBIOTIK_PRODUCT_ID ? "Kalbiotik SB" : metadata?.custom_manufacturer || row.manufacturer || "Apotekar",
    category,
    description,
    price,
    unitPrice: row.unit_price || undefined,
    oldPrice: hasSale ? regularPrice : undefined,
    discount: saleSavings > 0 ? `Ušteda ${Math.round(saleSavings)} RSD` : undefined,
    available: row.is_active && row.stock > 0,
    imageTone: "from-emerald-50 to-teal-100",
    image: metadata?.custom_image_url || row.image_url || undefined,
    tags: [],
    usage: "Koristiti prema uputstvu proizvođača ili savetu farmaceuta.",
    notes: "Za dodatne informacije obratite se farmaceutu.",
  };
}

export async function getAdminProducts(): Promise<AdminProduct[]> {
  const pageSize = 1000;
  const firstPage = await getAdminProductsResult({ page: 1, pageSize });
  const products = [...firstPage.products];
  const totalPages = Math.ceil(firstPage.total / pageSize);

  for (let page = 2; page <= totalPages; page += 1) {
    const result = await getAdminProductsResult({ page, pageSize });
    products.push(...result.products);
  }

  return products;
}

function normalizeAdminQuery(options?: AdminProductsQuery) {
  const defaultPageSize = options ? 25 : 1000;
  const pageSize = Math.min(Math.max(Number(options?.pageSize ?? defaultPageSize) || defaultPageSize, 1), 1000);
  const page = Math.max(Number(options?.page ?? 1) || 1, 1);

  return {
    query: (options?.query ?? "").trim().toLowerCase(),
    category: options?.category ?? "all",
    stock: options?.stock ?? "all",
    ecommerce: options?.ecommerce ?? "all",
    source: options?.source ?? "all",
    page,
    pageSize,
    offset: (page - 1) * pageSize,
  };
}

function getMockAdminProducts(): AdminProduct[] {
  return mockProducts.map((product) => ({
    id: product.id,
    phabis_id: null,
    source: "mock",
    wp_id: null,
    sku: product.id,
    barcode: null,
    slug: product.slug,
    name: product.name,
    description: product.description,
    category: product.category,
    manufacturer: product.brand,
    country_origin: null,
    importer: null,
    price: product.price,
    stock: product.available ? 10 : 0,
    image_url: product.image ?? null,
    unit_price: product.unitPrice ?? null,
    phabis_article_type_code: null,
    is_active: product.available,
    last_synced_at: null,
  }));
}

function filterAdminProducts(products: AdminProduct[], options?: AdminProductsQuery) {
  const filters = normalizeAdminQuery(options);
  const filtered = products.filter((product) => {
    const searchable = [product.name, product.sku, product.barcode, product.manufacturer, product.category]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const matchesQuery = filters.query ? searchable.includes(filters.query) : true;
    const matchesCategory = filters.category === "all" ? true : product.category === filters.category;
    const matchesStock =
      filters.stock === "all" ||
      (filters.stock === "active" && product.is_active) ||
      (filters.stock === "in-stock" && product.stock > 0 && product.is_active) ||
      (filters.stock === "out-of-stock" && product.stock <= 0) ||
      (filters.stock === "no-price" && product.price <= 0 && product.is_active) ||
      (filters.stock === "inactive" && !product.is_active);
    const matchesEcommerce =
      filters.ecommerce === "all" ||
      (filters.ecommerce === "visible" && product.metadata?.is_hidden === false) ||
      (filters.ecommerce === "featured" && product.metadata?.is_featured) ||
      (filters.ecommerce === "hidden" && product.metadata?.is_hidden) ||
      (filters.ecommerce === "sale" && product.metadata?.is_on_sale);

    const matchesSource = filters.source === "all" ? true : product.source === filters.source;

    return matchesQuery && matchesCategory && matchesStock && matchesEcommerce && matchesSource;
  });

  return {
    filtered,
    paged: filtered.slice(filters.offset, filters.offset + filters.pageSize),
    filters,
  };
}

function mapJoinedAdminProduct(row: AdminProductJoinedRow): AdminProduct {
  const saleStartDate = row.sale_start_date ? new Date(row.sale_start_date).toISOString() : null;
  const saleEndDate = row.sale_end_date ? new Date(row.sale_end_date).toISOString() : null;

  return {
    id: row.id,
    source: row.source,
    phabis_id: row.phabis_id,
    wp_id: row.wp_id,
    sku: row.sku,
    barcode: row.barcode,
    slug: row.slug,
    name: row.name,
    description: row.description,
    category: row.category,
    manufacturer: row.manufacturer,
    country_origin: row.country_origin,
    importer: row.importer,
    price: row.price,
    stock: row.stock,
    image_url: row.image_url,
    unit_price: row.unit_price,
    phabis_article_type_code: row.phabis_article_type_code,
    is_active: row.is_active,
    last_synced_at: row.last_synced_at,
    metadata: row.metadata_product_id
      ? {
          product_id: row.metadata_product_id,
          custom_title: row.custom_title,
          custom_description: row.custom_description,
          custom_manufacturer: row.custom_manufacturer,
          seo_title: row.seo_title,
          seo_description: row.seo_description,
          custom_image_url: row.custom_image_url,
          badge: row.badge,
          is_featured: Boolean(row.is_featured),
          featured_section: row.featured_section,
          sort_order: row.sort_order,
          is_hidden: Boolean(row.is_hidden),
          webshop_price: row.webshop_price,
          is_on_sale: Boolean(row.is_on_sale),
          sale_price: row.sale_price,
          sale_source: row.sale_source,
          sale_start_date: saleStartDate,
          sale_end_date: saleEndDate,
        }
      : undefined,
  };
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

export async function getAdminProductsResult(options?: AdminProductsQuery): Promise<AdminProductsResult> {
  const status = getSupabaseAdminStatus();
  const postgresStatus = getPostgresStatus();
  const sql = getPostgresClient();
  const filters = normalizeAdminQuery(options);

  if (sql) {
    try {
      const [rows, categoryRows] = await Promise.all([
        sql<AdminProductJoinedRow[]>`
          select
            count(*) over() as total_count,
            p.*,
            m.product_id as metadata_product_id,
            m.custom_title,
            m.custom_description,
            m.custom_manufacturer,
            m.seo_title,
            m.seo_description,
            m.custom_image_url,
            m.badge,
            m.is_featured,
            m.featured_section,
            m.sort_order,
            m.is_hidden,
            m.webshop_price,
            m.is_on_sale,
            m.sale_price,
            m.sale_source,
            m.sale_start_date,
            m.sale_end_date
          from products p
          left join product_ecommerce_metadata m on m.product_id = p.id
          where
            (${filters.source} = 'all' or p.source = ${filters.source})
            and
            (${filters.query} = '' or lower(
              coalesce(p.name, '') || ' ' ||
              coalesce(p.sku, '') || ' ' ||
              coalesce(p.barcode, '') || ' ' ||
              coalesce(p.manufacturer, '') || ' ' ||
              coalesce(p.category, '')
            ) like ${`%${filters.query}%`})
            and (${filters.category} = 'all' or p.category = ${filters.category})
            and (
              ${filters.stock} = 'all'
              or (${filters.stock} = 'active' and p.is_active = true)
              or (${filters.stock} = 'in-stock' and p.stock > 0 and p.is_active = true)
              or (${filters.stock} = 'out-of-stock' and p.stock <= 0)
              or (${filters.stock} = 'no-price' and p.price <= 0 and p.is_active = true)
              or (${filters.stock} = 'inactive' and p.is_active = false)
            )
            and (
              ${filters.ecommerce} = 'all'
              or (${filters.ecommerce} = 'visible' and m.is_hidden = false)
              or (${filters.ecommerce} = 'featured' and coalesce(m.is_featured, false) = true)
              or (${filters.ecommerce} = 'hidden' and coalesce(m.is_hidden, false) = true)
              or (${filters.ecommerce} = 'sale' and coalesce(m.is_on_sale, false) = true)
            )
          order by p.name asc
          limit ${filters.pageSize}
          offset ${filters.offset}
        `,
        sql<{ category: string }[]>`
          select distinct category
          from products
          where (${filters.source} = 'all' or source = ${filters.source})
            and category is not null
          order by category asc
        `,
      ]);

      return {
        products: rows.map(mapJoinedAdminProduct),
        total: rows.length ? Number(rows[0].total_count) : 0,
        categories: categoryRows.map((row) => row.category),
        page: filters.page,
        pageSize: filters.pageSize,
        status,
        postgresStatus,
        error: null,
        metadataError: null,
      };
    } catch (error) {
      console.error("Failed to load admin products through Postgres", error);
      return {
        products: [],
        total: 0,
        categories: [],
        page: filters.page,
        pageSize: filters.pageSize,
        status,
        postgresStatus,
        error: `Postgres error: ${error instanceof Error ? error.message : String(error)}`,
        metadataError: null,
      };
    }
  }

  if (!isSupabaseConfigured()) {
    const products = getMockAdminProducts();
    const { paged, filtered } = filterAdminProducts(products, options);
    return {
      products: paged,
      total: filtered.length,
      categories: Array.from(new Set(products.map((product) => product.category).filter((value): value is string => Boolean(value)))).sort(),
      page: filters.page,
      pageSize: filters.pageSize,
      status,
      postgresStatus,
      error: "Supabase admin key nije konfigurisan, prikazuje se mock fallback.",
      metadataError: null,
    };
  }

  const [productsResponse, metadataResponse, categoriesResponse] = await Promise.all([
    fetchSupabaseTable<ProductRow>(
      "products",
      `select=*&order=name.asc${filters.source === "all" ? "" : `&source=eq.${encodeURIComponent(filters.source)}`}`
    ),
    fetchSupabaseTable<MetadataRow>("product_ecommerce_metadata", "select=*"),
    fetchSupabaseTable<{ category: string }>(
      "products",
      `select=category&category=not.is.null${filters.source === "all" ? "" : `&source=eq.${encodeURIComponent(filters.source)}`}`
    ),
  ]);

  const rows = productsResponse.data;
  const metadataRows = metadataResponse.data;

  if (productsResponse.error || !rows) {
    console.error("Failed to load admin products", productsResponse.error);
    return {
      products: [],
      total: 0,
      categories: [],
      page: filters.page,
      pageSize: filters.pageSize,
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
  const allProducts = rows.map((row) => ({
    ...row,
    metadata: metadataByProductId.get(row.id),
  }));
  const { paged, filtered } = filterAdminProducts(allProducts, options);

  return {
    products: paged,
    total: filtered.length,
    categories: Array.from(new Set((categoriesResponse.data ?? []).map((row) => row.category).filter(Boolean))).sort(),
    page: filters.page,
    pageSize: filters.pageSize,
    status,
    postgresStatus,
    error: null,
    metadataError: metadataResponse.error,
  };
}

async function getCatalogProductsUncached(): Promise<Product[]> {
  const sql = getPostgresClient();
  const activeSource = await getActiveCatalogSource();

  if (sql) {
    try {
      const rows = await sql<AdminProductJoinedRow[]>`
        select
          p.*,
          m.product_id as metadata_product_id,
          m.custom_title,
          m.custom_description,
          m.custom_manufacturer,
          m.seo_title,
          m.seo_description,
          m.custom_image_url,
          m.badge,
          m.is_featured,
          m.featured_section,
          m.sort_order,
          m.is_hidden,
          m.webshop_price,
          m.is_on_sale,
          m.sale_price,
          m.sale_source,
          m.sale_start_date,
          m.sale_end_date
        from products p
        left join product_ecommerce_metadata m on m.product_id = p.id
        where
          (p.source = ${activeSource} or p.id = ${KALBIOTIK_PRODUCT_ID} or m.is_hidden = false)
          and p.is_active = true
          and coalesce(m.webshop_price, p.price) > 0
          and (${activeSource} = 'wordpress' or p.source = 'wordpress' or p.phabis_article_type_code = 2858 or p.id = ${KALBIOTIK_PRODUCT_ID})
          and m.is_hidden = false
        order by coalesce(m.sort_order, 0) asc, p.name asc
      `;

      return rows.map(mapJoinedAdminProduct).map(mapRowToProduct);
    } catch (error) {
      console.error("Failed to load catalog products through Postgres", error);
    }
  }

  if (!isSupabaseConfigured()) return mockProducts;

  const [productsResponse, metadataResponse] = await Promise.all([
    fetchSupabaseTable<ProductRow>(
      "products",
      activeSource === "wordpress"
        ? "select=*&source=eq.wordpress&is_active=eq.true&order=name.asc"
        : "select=*&source=eq.phabis&is_active=eq.true&phabis_article_type_code=eq.2858&order=name.asc"
    ),
    fetchSupabaseTable<MetadataRow>("product_ecommerce_metadata", "select=*"),
  ]);

  if (productsResponse.error || !productsResponse.data) {
    console.error("Failed to load catalog products", productsResponse.error);
    return [];
  }

  if (metadataResponse.error) {
    console.error("Failed to load catalog metadata", metadataResponse.error);
  }

  const metadataByProductId = new Map((metadataResponse.data ?? []).map((row) => [row.product_id, row]));
  return productsResponse.data
    .map((row) => ({ ...row, metadata: metadataByProductId.get(row.id) }))
    .filter((product) => {
      const matchesSource = product.source === activeSource || product.metadata?.is_hidden === false;
      const isSellableSource = activeSource === "wordpress" || product.phabis_article_type_code === 2858;
      const isSellableWordPressOverride = product.source === "wordpress" && product.metadata?.is_hidden === false;
      return matchesSource && product.is_active && Number(product.metadata?.webshop_price ?? product.price) > 0 && (isSellableSource || isSellableWordPressOverride) && product.metadata?.is_hidden === false;
    })
    .sort((a, b) => (a.metadata?.sort_order ?? 0) - (b.metadata?.sort_order ?? 0))
    .map(mapRowToProduct);
}

export async function getCatalogProductBySlug(slug: string) {
  const products = await getCatalogProducts();
  return products.find((product) => product.slug === slug);
}

async function getCatalogCategorySummariesUncached(): Promise<CatalogCategorySummary[]> {
  const sql = getPostgresClient();
  const activeSource = await getActiveCatalogSource();

  if (sql) {
    try {
      const rows = await sql<{ name: string; count: number | string }[]>`
        select category as name, count(*)::int as count
        from products p
        left join product_ecommerce_metadata m on m.product_id = p.id
        where
          (p.source = ${activeSource} or p.id = ${KALBIOTIK_PRODUCT_ID} or m.is_hidden = false)
          and p.is_active = true
          and coalesce(m.webshop_price, p.price) > 0
          and (${activeSource} = 'wordpress' or p.source = 'wordpress' or p.phabis_article_type_code = 2858 or p.id = ${KALBIOTIK_PRODUCT_ID})
          and m.is_hidden = false
          and p.category is not null
          and p.category <> 'NELEK'
        group by p.category
        order by count(*) desc, p.category asc
      `;

      const counts = new Map<string, number>();
      for (const row of rows) {
        const name = normalizeCategoryName(row.name);
        if (!name || isCatalogSystemCategory(name)) continue;
        counts.set(name, (counts.get(name) ?? 0) + Number(row.count));
      }

      return Array.from(counts.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "sr"));
    } catch (error) {
      console.error("Failed to load catalog category summaries", error);
    }
  }

  const products = await getCatalogProducts();
  const counts = new Map<string, number>();
  for (const product of products) {
    if (!product.category || isCatalogSystemCategory(product.category)) continue;
    counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "sr"));
}

const getCachedCatalogProducts = unstable_cache(getCatalogProductsUncached, ["catalog-products-v3"], {
  revalidate: 60,
  tags: [CATALOG_CACHE_TAG],
});

const getCachedCatalogCategorySummaries = unstable_cache(getCatalogCategorySummariesUncached, ["catalog-category-summaries-v3"], {
  revalidate: 60,
  tags: [CATALOG_CACHE_TAG],
});

export async function getCatalogProducts(): Promise<Product[]> {
  return getCachedCatalogProducts();
}

export async function getCatalogCategorySummaries(): Promise<CatalogCategorySummary[]> {
  return getCachedCatalogCategorySummaries();
}
