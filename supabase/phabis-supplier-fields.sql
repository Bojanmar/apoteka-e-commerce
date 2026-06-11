alter table products add column if not exists country_origin text;
alter table products add column if not exists importer text;
alter table product_ecommerce_metadata add column if not exists custom_manufacturer text;
