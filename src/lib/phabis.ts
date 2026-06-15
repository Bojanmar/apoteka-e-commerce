import { getSupabaseAdmin } from "@/lib/supabase-admin";

const DEFAULT_BASE_URL = "https://proddataapi.phabis.rs/";
const DEFAULT_PAGE_LIMIT = 5000;
const MAX_PAGE_COUNT = 1000;
const TEST_LIMIT_THRESHOLD = 500;
const DEFAULT_SYNC_BATCH_SIZE = 5000;
const MAX_SYNC_BATCH_SIZE = 10000;
const RX_ARTICLE_TYPE_CODE = 2856;
const NELEK_ARTICLE_TYPE_CODE = 2858;
const ACTIVE_STATUS_CODE = 851;
const MANUFACTURER_PARTNER_TYPE_CODE = 531;

type PhabisCategory = {
  CategoryCode?: string | null;
  CategoryName?: string | null;
};

type PhabisProduct = {
  ProductPhabisId: number;
  ProductPhabisCode?: number | string | null;
  PluCode?: number | string | null;
  fk_st_22?: number | null;
  Fk_ST_22?: number | null;
  fk_st_192?: number | null;
  Fk_ST_192?: number | null;
  Fk_St_469?: number | null;
  TaxValue?: number | null;
  JKL?: string | null;
  ATC?: string | null;
  ProductName?: string | null;
  ProductShortName?: string | null;
  ProductDescription?: string | null;
  List?: string | number | null;
  CategoryCode?: string | null;
  MedicalDevice?: number | boolean | null;
  BrandName?: string | null;
  Assortment?: string | null;
};

type PhabisBarcode = {
  PhabisProductId: number;
  Barcode?: string | null;
};

type PhabisPrice = {
  ProductPhabisId: number;
  ProductPrice?: number | null;
  PriceBeforeLiflet?: number | null;
  UnitPrice?: string | null;
};

type PhabisStock = {
  ProductPhabisId: number;
  Stock?: number | null;
  CurrentStock?: number | null;
  ProductPrice?: number | null;
};

type PhabisLeaflet = {
  ProductPhabisId: number;
  LeafletType?: string | null;
  LeafletName?: string | null;
  LeafletDateFrom?: string | null;
  LeafletDateTo?: string | null;
  Price?: number | null;
  PriceBeforeLeaflet?: number | null;
  PharmacyPhabisId?: number | null;
};

type PhabisSupplier = {
  PhabisProductId: number;
  Supplier?: string | null;
  Fk_ST_8?: number | null;
  CountryOrigin?: string | null;
  Importer?: string | null;
};

type ProductUpsertRow = {
  phabis_id: string;
  sku: string;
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
  is_active: boolean;
  last_synced_at: string;
  tax_value: number | null;
  unit_price: string | null;
  atc: string | null;
  jkl: string | null;
  phabis_status_code: number | null;
  phabis_article_type_code: number | null;
  medical_device: boolean | null;
  assortment: string | null;
};

type ExistingProductSnapshot = {
  phabis_id: string;
  barcode: string | null;
  price: number;
  unit_price: string | null;
  manufacturer: string | null;
  country_origin: string | null;
  importer: string | null;
};

type LeafletMetadataUpsertRow = {
  product_id: string;
  is_on_sale: boolean;
  sale_price: number;
  sale_source: "phabis";
  sale_start_date: string | null;
  sale_end_date: string | null;
  updated_at: string;
};

export type PhabisSyncResult = {
  importedCount: number;
  updatedCount: number;
  failedCount: number;
  warnings: string[];
  scannedCount?: number;
  batchOffset?: number;
  batchSize?: number;
  nextOffset?: number;
  isComplete?: boolean;
};

export type PhabisCommerceSyncResult = {
  scannedCount: number;
  updatedCount: number;
  failedCount: number;
  warnings: string[];
};

export type PhabisSyncOptions = {
  maxProducts?: number | null;
  source?: "manual" | "cron";
  batchOffset?: number;
  batchSize?: number;
};

function getPositiveInteger(value: string | undefined, fallback: number | null) {
  const parsed = Number(value?.trim());
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback;
}

export function getCronBatchSize() {
  return getPositiveInteger(process.env.PHABIS_CRON_BATCH_SIZE || process.env.PHABIS_CRON_SYNC_LIMIT, DEFAULT_SYNC_BATCH_SIZE) ?? DEFAULT_SYNC_BATCH_SIZE;
}

export function getManualBatchSize() {
  return getPositiveInteger(process.env.PHABIS_MANUAL_BATCH_SIZE || process.env.PHABIS_MANUAL_SYNC_LIMIT, getCronBatchSize()) ?? getCronBatchSize();
}

function getPhabisConfig(options: PhabisSyncOptions = {}) {
  const rawMaxProducts = process.env.PHABIS_SYNC_LIMIT?.trim();
  const envMaxProducts = rawMaxProducts ? Math.min(Math.max(Number(rawMaxProducts), 1), 10000) : null;
  const optionMaxProducts =
    typeof options.maxProducts === "number" ? Math.min(Math.max(Math.floor(options.maxProducts), 1), 10000) : null;
  const maxProducts = optionMaxProducts ?? envMaxProducts;

  return {
    baseUrl: (process.env.PHABIS_BASE_URL || DEFAULT_BASE_URL).trim(),
    username: (process.env.PHABIS_USERNAME || "").trim(),
    password: (process.env.PHABIS_PASSWORD || "").trim(),
    token: (process.env.PHABIS_TOKEN || "").trim(),
    pharmacyId: (process.env.PHABIS_PHARMACY_ID || "").trim(),
    includeRx: process.env.PHABIS_INCLUDE_RX === "true",
    importInactive: process.env.PHABIS_IMPORT_INACTIVE === "true",
    pageLimit: Math.min(maxProducts ?? DEFAULT_PAGE_LIMIT, DEFAULT_PAGE_LIMIT),
    maxProducts,
  };
}

export function getPhabisStatus() {
  const config = getPhabisConfig();

  return {
    hasBaseUrl: Boolean(config.baseUrl),
    hasUsername: Boolean(config.username),
    hasPassword: Boolean(config.password),
    hasToken: Boolean(config.token),
    hasPharmacyId: Boolean(config.pharmacyId),
    includeRx: config.includeRx,
    importInactive: config.importInactive,
    limit: config.maxProducts,
  };
}

function assertConfigured(config = getPhabisConfig()) {
  const missing = [
    !config.baseUrl && "PHABIS_BASE_URL",
    !config.username && "PHABIS_USERNAME",
    !config.password && "PHABIS_PASSWORD",
    !config.token && "PHABIS_TOKEN",
  ].filter(Boolean);

  if (missing.length) {
    throw new Error(`Phabis nije konfigurisan. Nedostaje: ${missing.join(", ")}.`);
  }
}

function buildUrl(path: string, query?: URLSearchParams) {
  const config = getPhabisConfig();
  const base = config.baseUrl.endsWith("/") ? config.baseUrl : `${config.baseUrl}/`;
  const url = new URL(path.replace(/^\//, ""), base);
  if (query) {
    query.forEach((value, key) => url.searchParams.set(key, value));
  }

  return url.toString();
}

async function phabisFetch<T>(path: string, init?: RequestInit, query?: URLSearchParams): Promise<T> {
  const response = await fetch(buildUrl(path, query), {
    ...init,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Phabis API error ${response.status}: ${body.slice(0, 400)}`);
  }

  return (await response.json()) as T;
}

async function authorize() {
  const config = getPhabisConfig();
  assertConfigured(config);

  const response = await phabisFetch<unknown>("api/Authorize", {
    method: "POST",
    body: JSON.stringify({
      username: config.username,
      password: config.password,
      token: config.token,
    }),
  });

  const sessionToken = extractSessionToken(response);
  if (!sessionToken) {
    throw new Error(`Phabis authorize nije vratio SessionToken. Response shape: ${describeResponseShape(response)}.`);
  }

  return sessionToken;
}

function extractSessionToken(value: unknown): string | null {
  if (!value || typeof value !== "object") return null;

  if (Array.isArray(value)) {
    for (const item of value) {
      const token = extractSessionToken(item);
      if (token) return token;
    }
    return null;
  }

  const record = value as Record<string, unknown>;
  const direct =
    record.SessionToken ??
    record.sessionToken ??
    record.sessiontoken ??
    record.Sessiontoken ??
    record.Token ??
    record.token;

  if (typeof direct === "string" && direct.trim()) return direct.trim();

  for (const key of ["data", "Data", "result", "Result", "response", "Response"]) {
    const token = extractSessionToken(record[key]);
    if (token) return token;
  }

  return null;
}

function describeResponseShape(value: unknown): string {
  if (Array.isArray(value)) {
    const first = value[0];
    return `array length=${value.length}, first=${describeResponseShape(first)}`;
  }

  if (value && typeof value === "object") {
    return `object keys=${Object.keys(value as Record<string, unknown>).slice(0, 12).join(",") || "none"}`;
  }

  return typeof value;
}

function authPath(method: string, sessionToken: string, suffix = "") {
  const config = getPhabisConfig();
  return `api/${method}/${encodeURIComponent(config.token)}/${encodeURIComponent(sessionToken)}${suffix}`;
}

async function getAllPages<T>(method: string, sessionToken: string, limit: number, suffix = "", maxRows?: number) {
  const rows: T[] = [];

  for (let page = 0; page < MAX_PAGE_COUNT; page += 1) {
    const offset = page * limit;
    const query = new URLSearchParams({ offset: String(offset), limit: String(limit) });
    const batch = await phabisFetch<T[]>(authPath(method, sessionToken, suffix), undefined, query);
    const remaining = maxRows ? maxRows - rows.length : batch.length;
    rows.push(...batch.slice(0, remaining));

    if (batch.length < limit || (maxRows && rows.length >= maxRows)) break;
  }

  return rows;
}

async function getProductImportCandidates(sessionToken: string, config = getPhabisConfig()) {
  const productsForImport: PhabisProduct[] = [];
  const inactiveProductIds: string[] = [];
  const seenImportIds = new Set<string>();
  const seenInactiveIds = new Set<string>();
  let scannedCount = 0;
  let skippedInactiveCount = 0;

  for (let page = 0; page < MAX_PAGE_COUNT; page += 1) {
    const offset = page * config.pageLimit;
    const query = new URLSearchParams({ offset: String(offset), limit: String(config.pageLimit) });
    const batch = await phabisFetch<PhabisProduct[]>(authPath("ProductExtended", sessionToken), undefined, query);
    scannedCount += batch.length;

    for (const product of batch) {
      if (!product.ProductPhabisId) continue;
      const phabisId = String(product.ProductPhabisId);

      const isActive = isProductActive(product, config.includeRx);
      if (!isActive) {
        if (!seenInactiveIds.has(phabisId)) {
          inactiveProductIds.push(phabisId);
          seenInactiveIds.add(phabisId);
          skippedInactiveCount += 1;
        }
      }

      if ((config.importInactive || isActive) && !seenImportIds.has(phabisId)) {
        productsForImport.push(product);
        seenImportIds.add(phabisId);
      }

      if (config.maxProducts && productsForImport.length >= config.maxProducts) break;
    }

    if (batch.length < config.pageLimit || (config.maxProducts && productsForImport.length >= config.maxProducts)) break;
  }

  return {
    productsForImport,
    inactiveProductIds,
    scannedCount,
    skippedInactiveCount,
  };
}

async function getProductImportBatch(sessionToken: string, offset: number, limit: number, config = getPhabisConfig()) {
  const query = new URLSearchParams({ offset: String(offset), limit: String(limit) });
  const rawBatch = await phabisFetch<PhabisProduct[]>(authPath("ProductExtended", sessionToken), undefined, query);
  const apiIgnoredPaging = rawBatch.length > limit;
  const batch = apiIgnoredPaging ? rawBatch.slice(offset, offset + limit) : rawBatch.slice(0, limit);
  const productsForImport: PhabisProduct[] = [];
  const inactiveProductIds: string[] = [];
  const seenImportIds = new Set<string>();
  const seenInactiveIds = new Set<string>();
  let skippedInactiveCount = 0;

  for (const product of batch) {
    if (!product.ProductPhabisId) continue;
    const phabisId = String(product.ProductPhabisId);
    const isActive = isProductActive(product, config.includeRx);

    if (!isActive && !seenInactiveIds.has(phabisId)) {
      inactiveProductIds.push(phabisId);
      seenInactiveIds.add(phabisId);
      skippedInactiveCount += 1;
    }

    if ((config.importInactive || isActive) && !seenImportIds.has(phabisId)) {
      productsForImport.push(product);
      seenImportIds.add(phabisId);
    }
  }

  return {
    productsForImport,
    inactiveProductIds,
    scannedCount: batch.length,
    rawCount: rawBatch.length,
    apiIgnoredPaging,
    skippedInactiveCount,
    nextOffset: offset + limit,
    isComplete: apiIgnoredPaging ? offset + limit >= rawBatch.length : rawBatch.length < limit,
  };
}

function chunk<T>(items: T[], size: number) {
  const chunks: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }

  return chunks;
}

function normalizeText(value: unknown) {
  return String(value ?? "").trim();
}

function normalizeSlug(value: string) {
  const slug = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);

  return slug || "proizvod";
}

function numberOrNull(value: unknown) {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : null;
}

function mapByProductId<T extends { ProductPhabisId: number }>(rows: T[]) {
  return new Map(rows.map((row) => [String(row.ProductPhabisId), row]));
}

function mapBarcodes(rows: PhabisBarcode[]) {
  const grouped = new Map<string, Set<string>>();

  for (const row of rows) {
    const productId = String(row.PhabisProductId);
    const barcode = normalizeText(row.Barcode);
    if (!barcode) continue;

    const existing = grouped.get(productId) ?? new Set<string>();
    existing.add(barcode);
    grouped.set(productId, existing);
  }

  return new Map(Array.from(grouped.entries()).map(([productId, barcodes]) => [productId, Array.from(barcodes)]));
}

function formatApiError(error: unknown) {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  if (error && typeof error === "object") {
    const record = error as Record<string, unknown>;
    const parts = [record.message, record.details, record.hint, record.code]
      .map((part) => (typeof part === "string" ? part : null))
      .filter(Boolean);

    if (parts.length) return parts.join(" | ");

    try {
      return JSON.stringify(record);
    } catch {
      return "Nepoznata API greska.";
    }
  }

  return String(error);
}

function isProductActive(product: PhabisProduct, includeRx: boolean) {
  const statusCode = numberOrNull(product.fk_st_192 ?? product.Fk_ST_192);
  const articleTypeCode = numberOrNull(product.Fk_St_469);

  if (statusCode !== ACTIVE_STATUS_CODE) return false;
  if (!includeRx && articleTypeCode === RX_ARTICLE_TYPE_CODE) return false;

  return true;
}

function createProductRows(
  products: PhabisProduct[],
  categories: Map<string, string>,
  barcodesByProduct: Map<string, string[]>,
  pricesByProduct: Map<string, PhabisPrice>,
  stockByProduct: Map<string, PhabisStock>,
  syncedAt: string,
  config = getPhabisConfig(),
  existingProductsByPhabisId = new Map<string, ExistingProductSnapshot>(),
  wordpressCategoryByPhabisId = new Map<string, string>(),
  supplierByProductId = new Map<string, PhabisSupplier>()
) {
  return products
    .filter((product) => product.ProductPhabisId)
    .map<ProductUpsertRow>((product) => {
      const phabisId = String(product.ProductPhabisId);
      const price = pricesByProduct.get(phabisId);
      const stock = stockByProduct.get(phabisId);
      const existing = existingProductsByPhabisId.get(phabisId);
      const supplier = supplierByProductId.get(phabisId);
      const barcodes = barcodesByProduct.get(phabisId) ?? [];
      const name = normalizeText(product.ProductName || product.ProductShortName || `Phabis artikal ${phabisId}`);
      const sku = normalizeText(product.ProductPhabisCode || product.PluCode || phabisId);
      const categoryName = product.CategoryCode ? categories.get(product.CategoryCode) : null;
      const articleTypeCode = numberOrNull(product.Fk_St_469);
      const category =
        wordpressCategoryByPhabisId.get(phabisId) ||
        categoryName ||
        product.CategoryCode ||
        (articleTypeCode === NELEK_ARTICLE_TYPE_CODE ? "NELEK" : null);

      return {
        phabis_id: phabisId,
        sku,
        barcode: barcodes[0] ?? existing?.barcode ?? null,
        slug: `${normalizeSlug(name)}-${phabisId}`,
        name,
        description: normalizeText(product.ProductDescription || product.ProductShortName || name) || null,
        category,
        manufacturer: normalizeText(supplier?.Supplier || product.BrandName) || existing?.manufacturer || null,
        country_origin: normalizeText(supplier?.CountryOrigin) || existing?.country_origin || null,
        importer: normalizeText(supplier?.Importer) || existing?.importer || null,
        price: numberOrNull(price?.ProductPrice ?? stock?.ProductPrice) ?? existing?.price ?? 0,
        stock: numberOrNull(stock?.CurrentStock ?? stock?.Stock) ?? 0,
        image_url: null,
        is_active: isProductActive(product, config.includeRx),
        last_synced_at: syncedAt,
        tax_value: numberOrNull(product.TaxValue),
        unit_price: normalizeText(price?.UnitPrice) || existing?.unit_price || null,
        atc: normalizeText(product.ATC) || null,
        jkl: normalizeText(product.JKL) || null,
        phabis_status_code: numberOrNull(product.fk_st_192 ?? product.Fk_ST_192),
        phabis_article_type_code: articleTypeCode,
        medical_device: product.MedicalDevice === true || product.MedicalDevice === 1,
        assortment: normalizeText(product.Assortment) || null,
      };
    });
}

async function fetchStock(sessionToken: string, productIds: string[], config = getPhabisConfig()) {
  if (!config.pharmacyId) return [] as PhabisStock[];

  const rows: PhabisStock[] = [];
  for (const ids of chunk(productIds, 150)) {
    const query = new URLSearchParams({ ids: ids.join(",") });
    const path = authPath("stock", sessionToken, `/${encodeURIComponent(config.pharmacyId)}`);
    rows.push(...(await phabisFetch<PhabisStock[]>(path, { method: "GET" }, query)));
  }

  return rows;
}

async function fetchPrices(sessionToken: string, limit: number, maxRows: number | undefined, config = getPhabisConfig()) {
  if (!config.pharmacyId) return [] as PhabisPrice[];

  return getAllPages<PhabisPrice>("priceExtended", sessionToken, limit, `/${encodeURIComponent(config.pharmacyId)}`, maxRows);
}

async function fetchExistingProductSnapshots(phabisIds: string[]) {
  const supabase = getSupabaseAdmin();
  if (!supabase || !phabisIds.length) return new Map<string, ExistingProductSnapshot>();

  const rows: ExistingProductSnapshot[] = [];
  for (const batch of chunk(Array.from(new Set(phabisIds)), 500)) {
    const { data, error } = await supabase
      .from("products")
      .select("phabis_id, barcode, price, unit_price, manufacturer, country_origin, importer")
      .in("phabis_id", batch);

    if (error) throw new Error(`Existing products lookup failed: ${formatApiError(error)}`);
    rows.push(...((data ?? []) as ExistingProductSnapshot[]));
  }

  return new Map(rows.map((row) => [String(row.phabis_id), row]));
}

async function fetchManufacturers(sessionToken: string) {
  const rows = await phabisFetch<PhabisSupplier[]>(authPath("Supplier", sessionToken));
  return new Map(
    rows
      .filter((row) => numberOrNull(row.Fk_ST_8) === MANUFACTURER_PARTNER_TYPE_CODE)
      .map((row) => [String(row.PhabisProductId), row])
  );
}

async function fetchWordpressCategoryOverrides(phabisIds: string[]) {
  const supabase = getSupabaseAdmin();
  if (!supabase || !phabisIds.length) return new Map<string, string>();

  const mappings: Array<{ phabis_id: string; wp_id: string }> = [];
  for (const batch of chunk(Array.from(new Set(phabisIds)), 500)) {
    const { data, error } = await supabase
      .from("wordpress_phabis_mappings")
      .select("phabis_id, wp_id")
      .in("phabis_id", batch);

    if (error) throw new Error(`WordPress category mapping lookup failed: ${formatApiError(error)}`);
    mappings.push(...((data ?? []) as typeof mappings));
  }

  const wpIds = Array.from(new Set(mappings.map((row) => String(row.wp_id)).filter(Boolean)));
  const categoriesByWpId = new Map<string, string>();
  for (const batch of chunk(wpIds, 500)) {
    const { data, error } = await supabase
      .from("wordpress_products_raw")
      .select("wp_id, categories")
      .in("wp_id", batch);

    if (error) throw new Error(`WordPress categories lookup failed: ${formatApiError(error)}`);
    for (const row of (data ?? []) as Array<{ wp_id: string; categories: string[] | null }>) {
      const primaryCategory = normalizeText(row.categories?.[0]);
      if (primaryCategory) categoriesByWpId.set(String(row.wp_id), primaryCategory);
    }
  }

  return new Map(
    mappings.flatMap((mapping) => {
      const category = categoriesByWpId.get(String(mapping.wp_id));
      return category ? [[String(mapping.phabis_id), category] as const] : [];
    })
  );
}

async function upsertProducts(rows: ProductUpsertRow[]) {
  const supabase = getSupabaseAdmin();
  if (!supabase) throw new Error("Supabase admin nije konfigurisan.");

  let upserted = 0;
  for (const batch of chunk(rows, 500)) {
    const { error } = await supabase.from("products").upsert(batch, { onConflict: "phabis_id" });
    if (error) throw new Error(`Products upsert failed: ${formatApiError(error)}`);
    upserted += batch.length;
  }

  return upserted;
}

async function removeNonPhabisProducts() {
  // Non-Phabis products can be referenced by order history or another catalog
  // source. A Phabis sync must not delete them.
  return 0;
}

async function deactivatePhabisProducts(phabisIds: string[]) {
  const supabase = getSupabaseAdmin();
  if (!supabase) throw new Error("Supabase admin nije konfigurisan.");

  const uniqueIds = Array.from(new Set(phabisIds.filter(Boolean)));
  if (!uniqueIds.length) return 0;

  let deactivated = 0;
  for (const batch of chunk(uniqueIds, 500)) {
    const { error } = await supabase
      .from("products")
      .update({
        is_active: false,
        stock: 0,
        last_synced_at: new Date().toISOString(),
      })
      .in("phabis_id", batch);

    if (error) throw error;
    deactivated += batch.length;
  }

  return deactivated;
}

async function upsertBarcodes(rows: ProductUpsertRow[], barcodesByProduct: Map<string, string[]>) {
  const supabase = getSupabaseAdmin();
  if (!supabase) throw new Error("Supabase admin nije konfigurisan.");

  const productIds = Array.from(new Set(rows.map((row) => row.phabis_id)));
  if (!productIds.length) return;

  for (const batch of chunk(productIds, 500)) {
    const { error } = await supabase.from("product_barcodes").delete().in("phabis_id", batch);
    if (error) throw new Error(`Product barcodes delete failed: ${formatApiError(error)}`);
  }

  const products: { id: string; phabis_id: string }[] = [];
  for (const batch of chunk(productIds, 500)) {
    const { data, error } = await supabase
      .from("products")
      .select("id, phabis_id")
      .in("phabis_id", batch);

    if (error) throw new Error(`Products lookup for barcodes failed: ${formatApiError(error)}`);
    products.push(...((data ?? []) as { id: string; phabis_id: string }[]));
  }

  const productUuidByPhabisId = new Map(products.map((row) => [String(row.phabis_id), String(row.id)]));
  const seenBarcodeRows = new Set<string>();
  const barcodeRows = rows
    .flatMap((row) =>
      (barcodesByProduct.get(row.phabis_id) ?? []).map((barcode) => ({
        product_id: productUuidByPhabisId.get(row.phabis_id),
        phabis_id: row.phabis_id,
        barcode,
      }))
    )
    .filter((row) => {
      if (!row.product_id) return false;
      const key = `${row.phabis_id}:${row.barcode}`;
      if (seenBarcodeRows.has(key)) return false;
      seenBarcodeRows.add(key);
      return true;
    });

  for (const batch of chunk(barcodeRows, 500)) {
    const { error } = await supabase.from("product_barcodes").upsert(batch, { onConflict: "phabis_id,barcode" });
    if (error) throw new Error(`Product barcodes upsert failed: ${formatApiError(error)}`);
  }
}

async function upsertLeaflets(leaflets: PhabisLeaflet[], config = getPhabisConfig()) {
  const supabase = getSupabaseAdmin();
  if (!supabase || !leaflets.length) return 0;

  const filtered = leaflets.filter((leaflet) => {
    if (!leaflet.ProductPhabisId || !leaflet.Price) return false;
    if (!config.pharmacyId) return true;
    return !leaflet.PharmacyPhabisId || String(leaflet.PharmacyPhabisId) === config.pharmacyId;
  });

  if (!filtered.length) return 0;

  const phabisIds = Array.from(new Set(filtered.map((leaflet) => String(leaflet.ProductPhabisId))));
  const { data: products, error: productsError } = await supabase
    .from("products")
    .select("id, phabis_id")
    .in("phabis_id", phabisIds);

  if (productsError) throw productsError;

  const productUuidByPhabisId = new Map((products ?? []).map((row) => [String(row.phabis_id), String(row.id)]));
  const productIds = Array.from(productUuidByPhabisId.values());
  if (!productIds.length) return 0;

  const { data: metadata, error: metadataError } = await supabase
    .from("product_ecommerce_metadata")
    .select("product_id, sale_source")
    .in("product_id", productIds);

  if (metadataError) throw metadataError;

  const manuallyManagedProductIds = new Set(
    (metadata ?? []).filter((row) => row.sale_source === "manual").map((row) => String(row.product_id))
  );
  const latestByProductId = new Map<string, PhabisLeaflet>();

  for (const leaflet of filtered) {
    latestByProductId.set(String(leaflet.ProductPhabisId), leaflet);
  }

  const metadataRows = Array.from(latestByProductId.entries())
    .map<LeafletMetadataUpsertRow | null>(([phabisId, leaflet]) => {
      const productId = productUuidByPhabisId.get(phabisId);
      if (!productId || !leaflet.Price || manuallyManagedProductIds.has(productId)) return null;

      return {
        product_id: productId,
        is_on_sale: true,
        sale_price: leaflet.Price,
        sale_source: "phabis",
        sale_start_date: leaflet.LeafletDateFrom ?? null,
        sale_end_date: leaflet.LeafletDateTo ?? null,
        updated_at: new Date().toISOString(),
      };
    })
    .filter((row): row is LeafletMetadataUpsertRow => Boolean(row));

  for (const batch of chunk(metadataRows, 500)) {
    const { error } = await supabase.from("product_ecommerce_metadata").upsert(batch, { onConflict: "product_id" });
    if (error) throw error;
  }

  return metadataRows.length;
}

export async function syncPhabisCatalog(options: PhabisSyncOptions = {}): Promise<PhabisSyncResult> {
  const config = getPhabisConfig(options);
  const warnings: string[] = [];
  const sessionToken = await authorize();
  const syncedAt = new Date().toISOString();
  const batchSize = options.batchSize ? Math.min(Math.max(Math.floor(options.batchSize), 1), MAX_SYNC_BATCH_SIZE) : null;

  if (batchSize) {
    const batchOffset = Math.max(Math.floor(options.batchOffset ?? 0), 0);
    const candidates = await getProductImportBatch(sessionToken, batchOffset, batchSize, config);
    const [categoriesRaw, leaflets, supplierByProductId] = await Promise.all([
      phabisFetch<PhabisCategory[]>(authPath("Category", sessionToken)),
      phabisFetch<PhabisLeaflet[]>(authPath("Leaflets", sessionToken)).catch(() => []),
      fetchManufacturers(sessionToken),
    ]);

    if (!config.pharmacyId) {
      warnings.push("PHABIS_PHARMACY_ID nije postavljen, lager i cena po apoteci nisu sinhronizovani.");
    }

    const { productsForImport, inactiveProductIds, skippedInactiveCount } = candidates;
    const productIds = productsForImport.map((product) => String(product.ProductPhabisId)).filter(Boolean);
    const [stockRows, existingProductsByPhabisId, wordpressCategoryByPhabisId] = await Promise.all([
      fetchStock(sessionToken, productIds, config),
      fetchExistingProductSnapshots(productIds),
      fetchWordpressCategoryOverrides(productIds),
    ]);
    const categoryNameByCode = new Map(
      categoriesRaw
        .map((category) => [normalizeText(category.CategoryCode), normalizeText(category.CategoryName)] as const)
        .filter(([code, name]) => Boolean(code && name))
    );
    const rows = createProductRows(
      productsForImport,
      categoryNameByCode,
      new Map(),
      new Map(),
      mapByProductId(stockRows),
      syncedAt,
      config,
      existingProductsByPhabisId,
      wordpressCategoryByPhabisId,
      supplierByProductId
    );

    const removedNonPhabisCount = batchOffset === 0 ? await removeNonPhabisProducts() : 0;
    const upserted = await upsertProducts(rows);
    const deactivatedCount = config.importInactive ? 0 : await deactivatePhabisProducts(inactiveProductIds);
    const leafletCount = await upsertLeaflets(leaflets, config);

    warnings.push(
      `Batch sync: obradjen offset ${batchOffset}, velicina batch-a ${batchSize}, skenirano ${candidates.scannedCount}.` +
        (candidates.apiIgnoredPaging
          ? ` Phabis je vratio ${candidates.rawCount} redova, lokalno je obradjen segment ${batchOffset}-${Math.min(batchOffset + batchSize, candidates.rawCount)}.`
          : "")
    );
    if (removedNonPhabisCount > 0) warnings.push(`Uklonjeno proizvoda koji nisu iz Phabisa: ${removedNonPhabisCount}.`);
    if (skippedInactiveCount > 0 && !config.importInactive) warnings.push(`Preskoceno neaktivnih ili iskljucenih Phabis artikala u batch-u: ${skippedInactiveCount}.`);
    if (deactivatedCount > 0) warnings.push(`Deaktivirano ranije importovanih artikala koji sada nisu aktivni u batch-u: ${deactivatedCount}.`);
    if (!stockRows.length && productIds.length) warnings.push("Stock nije vratio lager/cenu za artikle u ovom batch-u.");
    if (leafletCount > 0) warnings.push(`Sinhronizovano akcija/lifleta: ${leafletCount}.`);
    warnings.push(candidates.isComplete ? "Batch sync je stigao do kraja Phabis liste." : `Sledeci batch pocinje od offset-a ${candidates.nextOffset}.`);

    return {
      importedCount: rows.length,
      updatedCount: upserted,
      failedCount: 0,
      warnings,
      scannedCount: candidates.scannedCount,
      batchOffset,
      batchSize,
      nextOffset: candidates.nextOffset,
      isComplete: candidates.isComplete,
    };
  }

  const candidates = await getProductImportCandidates(sessionToken, config);
  const [categoriesRaw, barcodes, prices, leaflets, supplierByProductId] = await Promise.all([
    phabisFetch<PhabisCategory[]>(authPath("Category", sessionToken)),
    getAllPages<PhabisBarcode>("Barcode", sessionToken, config.pageLimit, "", config.maxProducts ? Math.max(candidates.scannedCount * 3, config.maxProducts * 3) : undefined),
    fetchPrices(sessionToken, config.pageLimit, config.maxProducts ? Math.max(candidates.scannedCount, config.maxProducts) : undefined, config),
    phabisFetch<PhabisLeaflet[]>(authPath("Leaflets", sessionToken)).catch(() => []),
    fetchManufacturers(sessionToken),
  ]);

  if (!config.pharmacyId) {
    warnings.push("PHABIS_PHARMACY_ID nije postavljen, lager i cena po apoteci nisu sinhronizovani.");
  }
  if (config.maxProducts && config.maxProducts <= TEST_LIMIT_THRESHOLD) {
    warnings.push(`Test sync limit je aktivan: povuceno je najvise ${config.maxProducts} artikala.`);
  } else if (config.maxProducts && options.source === "cron") {
    warnings.push(`Cron sync je ogranicen na ${config.maxProducts} artikala da bi zavrsio u okviru Vercel limita.`);
  }

  const { productsForImport, inactiveProductIds, skippedInactiveCount } = candidates;
  const productIds = productsForImport.map((product) => String(product.ProductPhabisId)).filter(Boolean);
  const stockRows = await fetchStock(sessionToken, productIds, config);
  const wordpressCategoryByPhabisId = await fetchWordpressCategoryOverrides(productIds);
  const categoryNameByCode = new Map(
    categoriesRaw
      .map((category) => [normalizeText(category.CategoryCode), normalizeText(category.CategoryName)] as const)
      .filter(([code, name]) => Boolean(code && name))
  );
  const barcodesByProduct = mapBarcodes(barcodes);
  const pricesByProduct = mapByProductId(prices);
  const stockByProduct = mapByProductId(stockRows);
  const rows = createProductRows(
    productsForImport,
    categoryNameByCode,
    barcodesByProduct,
    pricesByProduct,
    stockByProduct,
    syncedAt,
    config,
    new Map(),
    wordpressCategoryByPhabisId,
    supplierByProductId
  );

  const removedNonPhabisCount = await removeNonPhabisProducts();
  const upserted = await upsertProducts(rows);
  const deactivatedCount = config.importInactive ? 0 : await deactivatePhabisProducts(inactiveProductIds);
  await upsertBarcodes(rows, barcodesByProduct);
  const leafletCount = await upsertLeaflets(leaflets, config);

  if (removedNonPhabisCount > 0) warnings.push(`Uklonjeno proizvoda koji nisu iz Phabisa: ${removedNonPhabisCount}.`);
  if (skippedInactiveCount > 0 && !config.importInactive) warnings.push(`Preskoceno neaktivnih ili iskljucenih Phabis artikala: ${skippedInactiveCount}.`);
  if (deactivatedCount > 0) warnings.push(`Deaktivirano ranije importovanih artikala koji sada nisu aktivni: ${deactivatedCount}.`);
  if (!prices.length) warnings.push("PriceExtended nije vratio cene ili nije pozvan zbog nedostatka PHABIS_PHARMACY_ID.");
  if (!stockRows.length) warnings.push("Stock nije vratio lager ili nije pozvan zbog nedostatka PHABIS_PHARMACY_ID.");
  if (leafletCount > 0) warnings.push(`Sinhronizovano akcija/lifleta: ${leafletCount}.`);

  return {
    importedCount: rows.length,
    updatedCount: upserted,
    failedCount: 0,
    warnings,
  };
}

export async function syncPhabisCommerceData(): Promise<PhabisCommerceSyncResult> {
  const supabase = getSupabaseAdmin();
  if (!supabase) throw new Error("Supabase admin nije konfigurisan.");

  const config = getPhabisConfig();
  if (!config.pharmacyId) {
    throw new Error("PHABIS_PHARMACY_ID nije postavljen, cena i lager ne mogu da se sinhronizuju.");
  }

  const { data: mappings, error: mappingsError } = await supabase
    .from("wordpress_phabis_mappings")
    .select("phabis_id");

  if (mappingsError) {
    throw new Error(`Ne mogu da ucitam mapirane artikle: ${formatApiError(mappingsError)}`);
  }

  const phabisIds = Array.from(
    new Set((mappings ?? []).map((row) => normalizeText(row.phabis_id)).filter(Boolean))
  );
  if (!phabisIds.length) {
    return {
      scannedCount: 0,
      updatedCount: 0,
      failedCount: 0,
      warnings: ["Nema mapiranih Phabis artikala za e-commerce sync."],
    };
  }

  const currentProducts: Array<{ id: string; phabis_id: string; price: number; stock: number }> = [];
  for (const batch of chunk(phabisIds, 500)) {
    const { data, error } = await supabase
      .from("products")
      .select("id, phabis_id, price, stock")
      .in("phabis_id", batch);

    if (error) {
      throw new Error(`Ne mogu da ucitam trenutne cene i lager: ${formatApiError(error)}`);
    }
    currentProducts.push(...((data ?? []) as typeof currentProducts));
  }

  const sessionToken = await authorize();
  const stockByProduct = mapByProductId(await fetchStock(sessionToken, phabisIds, config));
  const syncedAt = new Date().toISOString();
  const changes = currentProducts.flatMap((product) => {
    const stockRow = stockByProduct.get(String(product.phabis_id));
    if (!stockRow) return [];

    const price = numberOrNull(stockRow.ProductPrice) ?? Number(product.price);
    const stock = numberOrNull(stockRow.CurrentStock ?? stockRow.Stock) ?? Number(product.stock);
    if (price === Number(product.price) && stock === Number(product.stock)) return [];

    return [{ id: product.id, price, stock, last_synced_at: syncedAt }];
  });

  let failedCount = 0;
  for (const batch of chunk(changes, 25)) {
    const results = await Promise.all(
      batch.map((change) =>
        supabase
          .from("products")
          .update({
            price: change.price,
            stock: change.stock,
            last_synced_at: change.last_synced_at,
          })
          .eq("id", change.id)
      )
    );
    failedCount += results.filter((result) => Boolean(result.error)).length;
  }

  const warnings: string[] = [];
  const missingStockCount = phabisIds.length - stockByProduct.size;
  const missingProductCount = phabisIds.length - currentProducts.length;
  if (missingStockCount > 0) warnings.push(`Phabis nije vratio cenu/lager za ${missingStockCount} mapiranih artikala.`);
  if (missingProductCount > 0) warnings.push(`${missingProductCount} mapiranih artikala nije pronadjeno u tabeli products.`);
  if (failedCount > 0) warnings.push(`Nije sacuvano ${failedCount} izmena cena/lagera.`);

  return {
    scannedCount: phabisIds.length,
    updatedCount: changes.length - failedCount,
    failedCount,
    warnings,
  };
}
