import fs from "node:fs";
import path from "node:path";
import postgres from "postgres";

const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const index = trimmed.indexOf("=");
    if (index === -1) continue;
    const key = trimmed.slice(0, index).trim();
    let value = trimmed.slice(index + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

const sql = postgres(process.env.POSTGRES_URL, { ssl: "require", max: 1, prepare: false });

try {
  const [summary] = await sql`
    select
      (select count(*)::int from wordpress_products_raw) as raw_count,
      (select count(*)::int from products where source = 'wordpress') as wordpress_products,
      (select count(*)::int from products where source = 'wordpress' and image_url like '%/storage/v1/object/public/product-images/wp-import/%') as storage_images,
      (select count(*)::int from products where source = 'wordpress' and image_url like 'https://apotekar-online.rs/%') as old_wp_images,
      (select count(*)::int from products where source = 'wordpress' and image_url is null) as missing_images,
      (select count(*)::int from product_ecommerce_metadata m join products p on p.id = m.product_id where p.source = 'wordpress') as metadata_count
  `;
  console.log(JSON.stringify(summary, null, 2));
} finally {
  await sql.end({ timeout: 5 });
}
