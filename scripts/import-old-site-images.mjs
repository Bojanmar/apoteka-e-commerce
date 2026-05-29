import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import postgres from "postgres";

const OLD_SITE_PRODUCTS_URL = "https://apotekar-online.rs/wp-json/wc/store/products";
const DEFAULT_MIN_SCORE = 82;
const PRODUCT_IMAGE_BUCKET = "product-images";

const args = new Set(process.argv.slice(2));
const apply = args.has("--apply");
const includeExisting = args.has("--include-existing");
const visibleOnly = args.has("--visible-only");
const mirrorStorage = args.has("--mirror-storage");
const uploadStorage = args.has("--upload-storage");
const limitArg = process.argv.find((arg) => arg.startsWith("--limit="));
const minScoreArg = process.argv.find((arg) => arg.startsWith("--min-score="));
const limit = limitArg ? Number(limitArg.split("=")[1]) : null;
const minScore = minScoreArg ? Number(minScoreArg.split("=")[1]) : DEFAULT_MIN_SCORE;

loadEnvFile(".env.local");

const connectionString = process.env.POSTGRES_URL || process.env.DATABASE_URL;
if (!connectionString) {
  console.error("Missing POSTGRES_URL in .env.local.");
  process.exit(1);
}

const sql = postgres(connectionString, { ssl: "require", max: 1 });

try {
  const oldProducts = await fetchOldProducts();

  if (mirrorStorage) {
    const mirrorProducts = limit ? oldProducts.slice(0, limit) : oldProducts;
    printMirrorSummary({ oldProducts, mirrorProducts });

    if (apply) {
      await mirrorOldSiteImages(mirrorProducts);
      console.log(`Uploaded ${mirrorProducts.length} old site images to Supabase Storage.`);
    } else {
      console.log("Dry-run only. Run with --apply --mirror-storage to upload old site images to Supabase Storage.");
    }
  } else {
    const dbProducts = await fetchDatabaseProducts();
    const matches = matchProducts(dbProducts, oldProducts)
      .filter((match) => match.score >= minScore)
      .sort((a, b) => b.score - a.score || a.db.name.localeCompare(b.db.name, "sr"));

    const applyMatches = limit ? matches.slice(0, limit) : matches;

    printSummary({ oldProducts, dbProducts, matches, applyMatches });

    for (const match of applyMatches.slice(0, 25)) {
      console.log(
        `${apply ? "APPLY" : "DRY"} ${match.score} | ${match.db.name} -> ${match.old.name} | ${match.imageUrl}`,
      );
    }

    if (apply) {
      await applyImageMatches(applyMatches);
      console.log(`Updated ${applyMatches.length} product image URLs.`);
    } else {
      console.log(
        `Dry-run only. Run with --apply${uploadStorage ? " --upload-storage" : ""} to update product_ecommerce_metadata.custom_image_url.`,
      );
    }
  }
} finally {
  await sql.end({ timeout: 5 });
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

async function fetchOldProducts() {
  const products = [];

  for (let page = 1; page <= 100; page += 1) {
    const url = new URL(OLD_SITE_PRODUCTS_URL);
    url.searchParams.set("per_page", "100");
    url.searchParams.set("page", String(page));
    url.searchParams.set("orderby", "id");
    url.searchParams.set("order", "desc");

    const response = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "KaliteaImageImport/1.0",
      },
    });

    if (response.status === 400 || response.status === 404) break;
    if (!response.ok) {
      throw new Error(`Old site products fetch failed: ${response.status} ${await response.text()}`);
    }

    const pageProducts = await response.json();
    if (!Array.isArray(pageProducts) || pageProducts.length === 0) break;

    for (const product of pageProducts) {
      const imageUrl = product.images?.[0]?.src || product.images?.[0]?.thumbnail || null;
      if (!imageUrl) continue;

      products.push({
        id: product.id,
        name: decodeHtml(stripHtml(product.name || "")),
        sku: String(product.sku || "").trim(),
        permalink: product.permalink,
        imageUrl,
        normalizedName: normalize(product.name || ""),
      });
    }

    if (pageProducts.length < 100) break;
  }

  return products;
}

async function fetchDatabaseProducts() {
  const rows = await sql`
    select
      p.id,
      p.name,
      p.sku,
      p.barcode,
      p.manufacturer,
      p.price,
      p.is_active,
      coalesce(m.is_hidden, false) as is_hidden,
      m.custom_image_url
    from products p
    left join product_ecommerce_metadata m on m.product_id = p.id
    where p.phabis_id is not null
    order by p.name asc
  `;

  return rows
    .filter((row) => includeExisting || !row.custom_image_url)
    .filter((row) => !visibleOnly || (row.is_active && !row.is_hidden))
    .map((row) => ({
      ...row,
      normalizedName: normalize(row.name || ""),
      normalizedManufacturer: normalize(row.manufacturer || ""),
    }));
}

function matchProducts(dbProducts, oldProducts) {
  const matches = [];

  for (const dbProduct of dbProducts) {
    let best = null;

    for (const oldProduct of oldProducts) {
      const score = scoreMatch(dbProduct, oldProduct);
      if (!best || score > best.score) {
        best = { db: dbProduct, old: oldProduct, imageUrl: oldProduct.imageUrl, score };
      }
    }

    if (best && best.score > 0) matches.push(best);
  }

  return matches;
}

function scoreMatch(dbProduct, oldProduct) {
  const dbName = dbProduct.normalizedName;
  const oldName = oldProduct.normalizedName;
  if (!dbName || !oldName) return 0;
  if (dbName === oldName) return 100;

  const dbCompact = dbName.replace(/\s+/g, "");
  const oldCompact = oldName.replace(/\s+/g, "");
  if (dbCompact === oldCompact) return 98;

  if (dbName.length > 10 && oldName.includes(dbName)) return 90;
  if (oldName.length > 10 && dbName.includes(oldName)) return 88;

  const dbTokens = meaningfulTokens(dbName);
  const oldTokens = meaningfulTokens(oldName);
  const common = dbTokens.filter((token) => oldTokens.includes(token));
  if (common.length < 2) return 0;

  const overlap = common.length / Math.max(dbTokens.length, oldTokens.length);
  let score = Math.round(overlap * 84);

  if (dbTokens[0] && oldTokens[0] && dbTokens[0] === oldTokens[0]) score += 8;
  if (dbProduct.sku && oldProduct.sku && dbProduct.sku === oldProduct.sku) score += 15;

  return Math.min(score, 87);
}

function meaningfulTokens(value) {
  const ignored = new Set(["mg", "mcg", "g", "gr", "ml", "kom", "tbl", "caps", "kaps", "a", "za", "sa", "i"]);
  return value
    .split(" ")
    .map((token) => token.trim())
    .filter((token) => token.length >= 2 && !ignored.has(token));
}

function normalize(value) {
  return decodeHtml(stripHtml(String(value)))
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "dj")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripHtml(value) {
  return String(value).replace(/<[^>]*>/g, " ");
}

function decodeHtml(value) {
  return String(value)
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#215;/g, "x");
}

async function applyImageMatches(matches) {
  if (matches.length === 0) return;

  await sql.begin(async (tx) => {
    for (const match of matches) {
      const imageUrl = uploadStorage
        ? await uploadOldSiteImage(match.old, `matched/${match.db.id}`)
        : match.imageUrl;

      await tx`
        insert into product_ecommerce_metadata (
          product_id,
          custom_image_url,
          updated_at
        )
        values (
          ${match.db.id},
          ${imageUrl},
          now()
        )
        on conflict (product_id) do update set
          custom_image_url = excluded.custom_image_url,
          updated_at = now()
      `;
    }
  });
}

async function mirrorOldSiteImages(products) {
  for (const product of products) {
    const publicUrl = await uploadOldSiteImage(product, "old-site");
    console.log(`UPLOADED ${product.id} | ${product.name} | ${publicUrl}`);
  }
}

async function uploadOldSiteImage(oldProduct, prefix) {
  const { supabaseUrl, serviceKey } = getSupabaseUploadConfig();
  const sourceUrl = oldProduct.imageUrl;
  const imageResponse = await fetch(sourceUrl, {
    headers: {
      "User-Agent": "KaliteaImageImport/1.0",
    },
  });

  if (!imageResponse.ok) {
    throw new Error(`Image download failed: ${imageResponse.status} ${sourceUrl}`);
  }

  const contentType = imageResponse.headers.get("content-type") || "application/octet-stream";
  const fileExtension = getImageExtension(sourceUrl, contentType);
  const safeName = sanitizePathSegment(oldProduct.name || `old-product-${oldProduct.id}`);
  const storagePath = `${prefix}/${oldProduct.id}-${safeName}${fileExtension}`;
  const encodedPath = storagePath.split("/").map(encodeURIComponent).join("/");

  const uploadResponse = await fetch(
    `${supabaseUrl}/storage/v1/object/${PRODUCT_IMAGE_BUCKET}/${encodedPath}`,
    {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": contentType,
        "x-upsert": "true",
      },
      body: Buffer.from(await imageResponse.arrayBuffer()),
    },
  );

  if (!uploadResponse.ok) {
    const body = await uploadResponse.text();
    throw new Error(`Storage upload failed: ${uploadResponse.status} ${body.slice(0, 240)}`);
  }

  return `${supabaseUrl}/storage/v1/object/public/${PRODUCT_IMAGE_BUCKET}/${encodedPath}`;
}

function getSupabaseUploadConfig() {
  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "").trim().replace(/\/$/, "");
  const serviceKey = (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();

  if (!supabaseUrl) {
    throw new Error("Missing SUPABASE_URL or NEXT_PUBLIC_SUPABASE_URL in .env.local.");
  }
  if (!serviceKey) {
    throw new Error("Missing SUPABASE_SECRET_KEY or SUPABASE_SERVICE_ROLE_KEY in .env.local.");
  }

  return { supabaseUrl, serviceKey };
}

function sanitizePathSegment(value) {
  return normalize(value)
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]+/g, "")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "image";
}

function getImageExtension(sourceUrl, contentType) {
  const cleanPath = new URL(sourceUrl).pathname.toLowerCase();
  const pathExtension = cleanPath.match(/\.(jpe?g|png|webp|gif)$/)?.[0];
  if (pathExtension) return pathExtension;
  if (contentType.includes("png")) return ".png";
  if (contentType.includes("webp")) return ".webp";
  if (contentType.includes("gif")) return ".gif";
  if (contentType.includes("avif")) return ".avif";
  return ".jpg";
}

function printSummary({ oldProducts, dbProducts, matches, applyMatches }) {
  console.log(`Old site products with images: ${oldProducts.length}`);
  console.log(`Database products considered: ${dbProducts.length}`);
  console.log(`Matches above score ${minScore}: ${matches.length}`);
  if (limit) console.log(`Limit: ${limit}`);
  console.log(`Rows ${apply ? "to update" : "that would update"}: ${applyMatches.length}`);
}

function printMirrorSummary({ oldProducts, mirrorProducts }) {
  console.log(`Old site products with images: ${oldProducts.length}`);
  if (limit) console.log(`Limit: ${limit}`);
  console.log(`Rows ${apply ? "to upload" : "that would upload"}: ${mirrorProducts.length}`);

  for (const product of mirrorProducts.slice(0, 25)) {
    console.log(`${apply ? "UPLOAD" : "DRY"} | ${product.id} | ${product.name} | ${product.imageUrl}`);
  }
}
