import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import postgres from "postgres";

const DEFAULT_CSV_PATH = "wp_old/wc-product-export-3-6-2026-1780477848876.csv";
const PRODUCT_IMAGE_BUCKET = "product-images";
const IMAGE_PREFIX = "wp-import";
const CONCURRENCY = 6;

const args = new Set(process.argv.slice(2));
const apply = args.has("--apply");
const uploadImages = args.has("--upload-images");
const skipImages = args.has("--skip-images");
const assumeUploadedImages = args.has("--assume-uploaded-images");
const onlyFailures = args.has("--only-failures");
const limitArg = process.argv.find((arg) => arg.startsWith("--limit="));
const csvArg = process.argv.find((arg) => arg.startsWith("--csv="));
const limit = limitArg ? Number(limitArg.split("=")[1]) : null;
const csvPath = path.resolve(process.cwd(), csvArg ? csvArg.slice("--csv=".length) : DEFAULT_CSV_PATH);

loadEnvFile(".env.local");

const connectionString = process.env.POSTGRES_URL || process.env.DATABASE_URL;
if (!connectionString) {
  console.error("Missing POSTGRES_URL in .env.local.");
  process.exit(1);
}

const supabaseUrl = normalizeUrl(process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "");
const serviceKey = (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();

if (uploadImages && (!supabaseUrl || !serviceKey)) {
  console.error("Missing Supabase URL/service key for --upload-images.");
  process.exit(1);
}

const sql = postgres(connectionString, {
  ssl: "require",
  max: 1,
  connect_timeout: 10,
  idle_timeout: 20,
  prepare: false,
});

try {
  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  const sourceRows = Number.isFinite(limit) && limit > 0 ? rows.slice(0, limit) : rows;
  const failedWpIds = onlyFailures ? readFailureWpIds() : null;
  const products = sourceRows
    .map(mapWooRow)
    .filter((product) => product.wpId && product.name)
    .filter((product) => !failedWpIds || failedWpIds.has(product.wpId));
  const withImage = products.filter((product) => product.sourceImageUrl).length;
  const withoutImage = products.length - withImage;

  console.log(`CSV rows: ${rows.length}`);
  console.log(`Products considered: ${products.length}`);
  console.log(`Products with image URL: ${withImage}`);
  console.log(`Products without image URL: ${withoutImage}`);
  console.log(`Mode: ${apply ? "APPLY" : "DRY RUN"}${uploadImages ? " + upload images" : ""}`);

  if (!apply) {
    for (const product of products.slice(0, 8)) {
      console.log(`DRY | ${product.wpId} | ${product.name} | ${product.price} RSD | ${product.sourceImageUrl || "no image"}`);
    }
    console.log("Run with --apply --upload-images to import products and mirror images.");
    process.exit(0);
  }

  await ensureSchema();

  const imageResults = assumeUploadedImages
    ? new Map(products.filter((product) => product.sourceImageUrl).map((product) => [product.wpId, {
        ok: true,
        sourceUrl: product.sourceImageUrl,
        publicUrl: getStoragePublicUrl(product),
      }]))
    : uploadImages && !skipImages
    ? await mirrorImages(products.filter((product) => product.sourceImageUrl))
    : new Map();

  const stats = {
    rawUpserted: 0,
    productsUpserted: 0,
    metadataUpserted: 0,
    imagesUploaded: 0,
    imageFailed: 0,
  };

  for (const result of imageResults.values()) {
    if (result.ok) stats.imagesUploaded += 1;
    else stats.imageFailed += 1;
  }

  await sql.begin(async (tx) => {
    for (const [batchIndex, batch] of chunk(products, 250).entries()) {
      const rawRows = batch.map((product) => ({
        wp_id: product.wpId,
        sku: product.rawSku || null,
        name: product.name,
        slug: product.slug,
        type: product.type || null,
        published: product.published,
        visibility: product.visibility || null,
        short_description: product.shortDescription || null,
        description: product.description || null,
        regular_price: product.regularPrice,
        sale_price: product.salePrice,
        stock: product.stock,
        in_stock: product.inStock,
        categories: product.categories,
        tags: product.tags,
        brands: product.brands,
        images: product.images,
      }));

      await tx`
        insert into wordpress_products_raw ${tx(rawRows)}
        on conflict (wp_id) do update set
          sku = excluded.sku,
          name = excluded.name,
          slug = excluded.slug,
          type = excluded.type,
          published = excluded.published,
          visibility = excluded.visibility,
          short_description = excluded.short_description,
          description = excluded.description,
          regular_price = excluded.regular_price,
          sale_price = excluded.sale_price,
          stock = excluded.stock,
          in_stock = excluded.in_stock,
          categories = excluded.categories,
          tags = excluded.tags,
          brands = excluded.brands,
          images = excluded.images,
          imported_at = now()
      `;
      stats.rawUpserted += rawRows.length;

      const productRows = batch.map((product) => {
        const image = imageResults.get(product.wpId);
        const imageUrl = image?.ok ? image.publicUrl : product.sourceImageUrl;

        return {
          source: "wordpress",
          wp_id: product.wpId,
          sku: product.sku,
          barcode: product.gtin || null,
          slug: product.slug,
          name: product.name,
          description: product.description || product.shortDescription || null,
          category: product.primaryCategory || null,
          manufacturer: product.primaryBrand || null,
          price: product.price,
          stock: product.stock,
          image_url: imageUrl || null,
          is_active: product.published,
          last_synced_at: new Date().toISOString(),
        };
      });

      const upsertedProducts = await tx`
        insert into products ${tx(productRows)}
        on conflict (wp_id) do update set
          source = 'wordpress',
          sku = excluded.sku,
          barcode = excluded.barcode,
          slug = excluded.slug,
          name = excluded.name,
          description = excluded.description,
          category = excluded.category,
          manufacturer = excluded.manufacturer,
          price = excluded.price,
          stock = excluded.stock,
          image_url = excluded.image_url,
          is_active = excluded.is_active,
          last_synced_at = now()
        returning id, wp_id
      `;
      stats.productsUpserted += upsertedProducts.length;

      const productIdByWpId = new Map(upsertedProducts.map((row) => [String(row.wp_id), String(row.id)]));
      const metadataRows = batch
        .map((product) => {
          const productId = productIdByWpId.get(product.wpId);
          if (!productId) return null;
          const image = imageResults.get(product.wpId);
          const imageUrl = image?.ok ? image.publicUrl : product.sourceImageUrl;

          return {
            product_id: productId,
            custom_title: product.name,
            custom_description: product.description || product.shortDescription || null,
            custom_image_url: imageUrl || null,
            is_hidden: product.visibility === "hidden" || !product.published,
            is_on_sale: product.salePrice !== null && product.salePrice > 0 && product.salePrice < product.regularPrice,
            sale_price: product.salePrice,
            updated_at: new Date().toISOString(),
          };
        })
        .filter(Boolean);

      await tx`
        insert into product_ecommerce_metadata ${tx(metadataRows)}
        on conflict (product_id) do update set
          custom_title = excluded.custom_title,
          custom_description = excluded.custom_description,
          custom_image_url = excluded.custom_image_url,
          is_hidden = excluded.is_hidden,
          is_on_sale = excluded.is_on_sale,
          sale_price = excluded.sale_price,
          updated_at = now()
      `;
      stats.metadataUpserted += metadataRows.length;
      console.log(`DB batches upserted: ${Math.min((batchIndex + 1) * 250, products.length)}/${products.length}`);
    }
  });

  await writeFailureReport(imageResults);

  console.log(`Raw rows upserted: ${stats.rawUpserted}`);
  console.log(`Products upserted: ${stats.productsUpserted}`);
  console.log(`Metadata rows upserted: ${stats.metadataUpserted}`);
  console.log(`Images uploaded: ${stats.imagesUploaded}`);
  console.log(`Image failures: ${stats.imageFailed}`);
} finally {
  await sql.end({ timeout: 5 });
}

async function ensureSchema() {
  await sql`
    create table if not exists wordpress_products_raw (
      wp_id text primary key,
      sku text,
      name text not null,
      slug text,
      type text,
      published boolean not null default true,
      visibility text,
      short_description text,
      description text,
      regular_price numeric(12,2) not null default 0,
      sale_price numeric(12,2),
      stock numeric(12,3) not null default 0,
      in_stock boolean not null default false,
      categories text[] not null default '{}',
      tags text[] not null default '{}',
      brands text[] not null default '{}',
      images text[] not null default '{}',
      raw_json jsonb not null default '{}'::jsonb,
      imported_at timestamptz not null default now()
    )
  `;

  await sql`alter table products add column if not exists source text not null default 'phabis'`;
  await sql`alter table products add column if not exists wp_id text`;
  await sql`alter table products add column if not exists wp_permalink text`;
  await sql`alter table products add column if not exists source_updated_at timestamptz`;
  await sql`create unique index if not exists products_wp_id_unique on products(wp_id)`;
  await sql`create index if not exists products_source_idx on products(source)`;
  await sql`
    update storage.buckets
    set file_size_limit = greatest(coalesce(file_size_limit, 0), 15728640)
    where id = ${PRODUCT_IMAGE_BUCKET}
  `;
}

async function mirrorImages(products) {
  const results = new Map();
  let completed = 0;

  await runPool(products, CONCURRENCY, async (product) => {
    const result = await uploadProductImage(product);
    results.set(product.wpId, result);
    completed += 1;
    if (completed % 100 === 0 || completed === products.length) {
      const failed = Array.from(results.values()).filter((item) => !item.ok).length;
      console.log(`Images processed: ${completed}/${products.length}, failed: ${failed}`);
    }
  });

  return results;
}

async function uploadProductImage(product) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const result = await uploadProductImageOnce(product);
    if (result.ok) return result;
    if (attempt === 3 || !shouldRetryImageError(result.error)) return result;
    await delay(700 * attempt);
  }

  return { ok: false, sourceUrl: product.sourceImageUrl, error: "unknown upload failure" };
}

async function uploadProductImageOnce(product) {
  try {
    const response = await fetch(product.sourceImageUrl, {
      headers: { "User-Agent": "KaliteaWordPressImport/1.0" },
    });

    if (!response.ok) {
      return { ok: false, sourceUrl: product.sourceImageUrl, error: `download ${response.status}` };
    }

    const contentType = response.headers.get("content-type") || "application/octet-stream";
    const extension = getImageExtension(product.sourceImageUrl, contentType);
    const storagePath = `${IMAGE_PREFIX}/${product.wpId}-${sanitizePathSegment(product.name)}${extension}`;
    const encodedPath = storagePath.split("/").map(encodeURIComponent).join("/");
    const uploadResponse = await fetch(`${supabaseUrl}/storage/v1/object/${PRODUCT_IMAGE_BUCKET}/${encodedPath}`, {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": contentType,
        "x-upsert": "true",
      },
      body: Buffer.from(await response.arrayBuffer()),
    });

    if (!uploadResponse.ok) {
      const body = await uploadResponse.text();
      return { ok: false, sourceUrl: product.sourceImageUrl, error: `upload ${uploadResponse.status}: ${body.slice(0, 180)}` };
    }

    return {
      ok: true,
      sourceUrl: product.sourceImageUrl,
      publicUrl: `${supabaseUrl}/storage/v1/object/public/${PRODUCT_IMAGE_BUCKET}/${encodedPath}`,
    };
  } catch (error) {
    return {
      ok: false,
      sourceUrl: product.sourceImageUrl,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

function shouldRetryImageError(error) {
  return String(error || "").includes("503") || String(error || "").includes("fetch failed");
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function writeFailureReport(imageResults) {
  const failures = Array.from(imageResults.entries())
    .filter(([, result]) => !result.ok)
    .map(([wpId, result]) => ({ wpId, sourceUrl: result.sourceUrl, error: result.error }));

  if (!failures.length) return;

  const reportPath = path.resolve(process.cwd(), "wp_old", "image-import-failures.json");
  fs.writeFileSync(reportPath, JSON.stringify(failures, null, 2));
  console.log(`Failure report: ${reportPath}`);
}

function mapWooRow(row) {
  const wpId = clean(row.ID);
  const name = decodeHtml(stripHtml(row.Name || ""));
  const images = splitList(row.Images);
  const regularPrice = numberOrZero(row["Regular price"]);
  const salePrice = numberOrNull(row["Sale price"]);
  const price = salePrice && salePrice > 0 ? salePrice : regularPrice;
  const categories = splitList(row.Categories);
  const brands = splitList(row.Brands);
  const rawSku = clean(row.SKU);

  return {
    wpId,
    rawSku,
    sku: rawSku || `wp-${wpId}`,
    gtin: clean(row["GTIN, UPC, EAN, or ISBN"]),
    name,
    slug: `${normalizeSlug(name)}-${wpId}`,
    type: clean(row.Type),
    published: truthy(row.Published),
    visibility: clean(row["Visibility in catalog"]).toLowerCase(),
    shortDescription: decodeHtml(stripHtml(row["Short description"] || "")),
    description: decodeHtml(stripHtml(row.Description || "")),
    regularPrice,
    salePrice,
    price,
    stock: numberOrNull(row.Stock) ?? (truthy(row["In stock?"]) ? 999 : 0),
    inStock: truthy(row["In stock?"]),
    categories,
    tags: splitList(row.Tags),
    brands,
    images,
    sourceImageUrl: images[0] || null,
    primaryCategory: categories[0] || null,
    primaryBrand: brands[0] || null,
    raw: row,
  };
}

function parseCsv(content) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let index = 0; index < content.length; index += 1) {
    const char = content[index];
    const next = content[index + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        field += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === "," && !inQuotes) {
      row.push(field);
      field = "";
      continue;
    }

    if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(field);
      if (row.some((value) => value !== "")) rows.push(row);
      row = [];
      field = "";
      continue;
    }

    field += char;
  }

  if (field || row.length) {
    row.push(field);
    if (row.some((value) => value !== "")) rows.push(row);
  }

  const headers = (rows.shift() ?? []).map((header) => header.replace(/^\uFEFF/, "").trim());
  return rows.map((values) => Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""])));
}

async function runPool(items, concurrency, worker) {
  let nextIndex = 0;
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (nextIndex < items.length) {
      const item = items[nextIndex];
      nextIndex += 1;
      await worker(item);
    }
  });

  await Promise.all(workers);
}

function splitList(value) {
  return clean(value)
    .split(",")
    .map((item) => decodeHtml(stripHtml(item)).trim())
    .filter(Boolean);
}

function clean(value) {
  return String(value ?? "").trim();
}

function numberOrNull(value) {
  const normalized = clean(value).replace(/\./g, "").replace(",", ".");
  if (!normalized) return null;
  const numberValue = Number(normalized);
  return Number.isFinite(numberValue) ? numberValue : null;
}

function numberOrZero(value) {
  return numberOrNull(value) ?? 0;
}

function truthy(value) {
  return ["1", "true", "yes", "da"].includes(clean(value).toLowerCase());
}

function normalizeSlug(value) {
  return clean(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "dj")
    .replace(/Đ/g, "dj")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "proizvod";
}

function sanitizePathSegment(value) {
  return normalizeSlug(value).slice(0, 80) || "image";
}

function getStoragePublicUrl(product) {
  const extension = getImageExtension(product.sourceImageUrl, "");
  const storagePath = `${IMAGE_PREFIX}/${product.wpId}-${sanitizePathSegment(product.name)}${extension}`;
  const encodedPath = storagePath.split("/").map(encodeURIComponent).join("/");
  return `${supabaseUrl}/storage/v1/object/public/${PRODUCT_IMAGE_BUCKET}/${encodedPath}`;
}

function chunk(items, size) {
  const chunks = [];
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }
  return chunks;
}

function stripHtml(value) {
  return String(value).replace(/<[^>]*>/g, " ").replace(/\\n/g, " ");
}

function decodeHtml(value) {
  return String(value)
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#215;/g, "x")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getImageExtension(sourceUrl, contentType) {
  const cleanPath = new URL(sourceUrl).pathname.toLowerCase();
  const pathExtension = cleanPath.match(/\.(jpe?g|png|webp|gif|avif)$/)?.[0];
  if (pathExtension) return pathExtension;
  if (contentType.includes("png")) return ".png";
  if (contentType.includes("webp")) return ".webp";
  if (contentType.includes("gif")) return ".gif";
  if (contentType.includes("avif")) return ".avif";
  return ".jpg";
}

function normalizeUrl(value) {
  return clean(value).replace(/\/$/, "");
}

function loadEnvFile(fileName) {
  const envPath = path.resolve(process.cwd(), fileName);
  if (!fs.existsSync(envPath)) return;

  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separator = trimmed.indexOf("=");
    if (separator === -1) continue;

    const key = trimmed.slice(0, separator).trim();
    let value = trimmed.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

function readFailureWpIds() {
  const reportPath = path.resolve(process.cwd(), "wp_old", "image-import-failures.json");
  if (!fs.existsSync(reportPath)) {
    console.log(`No failure report found: ${reportPath}`);
    return new Set();
  }

  const failures = JSON.parse(fs.readFileSync(reportPath, "utf8"));
  return new Set(failures.map((failure) => String(failure.wpId)).filter(Boolean));
}
