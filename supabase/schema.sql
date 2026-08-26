create extension if not exists "pgcrypto";

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  15728640,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  phabis_id text unique,
  sku text unique,
  barcode text,
  source text not null default 'phabis',
  wp_id text unique,
  wp_permalink text,
  slug text unique not null,
  name text not null,
  description text,
  category text,
  manufacturer text,
  country_origin text,
  importer text,
  price numeric(12,2) not null default 0,
  stock numeric(12,3) not null default 0,
  image_url text,
  tax_value numeric(6,2),
  unit_price text,
  atc text,
  jkl text,
  phabis_status_code integer,
  phabis_article_type_code integer,
  medical_device boolean,
  assortment text,
  is_active boolean not null default true,
  source_updated_at timestamptz,
  last_synced_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table products
  alter column price type numeric(12,2) using price::numeric,
  alter column stock type numeric(12,3) using stock::numeric;

alter table products add column if not exists tax_value numeric(6,2);
alter table products add column if not exists unit_price text;
alter table products add column if not exists atc text;
alter table products add column if not exists jkl text;
alter table products add column if not exists phabis_status_code integer;
alter table products add column if not exists phabis_article_type_code integer;
alter table products add column if not exists medical_device boolean;
alter table products add column if not exists assortment text;
alter table products add column if not exists country_origin text;
alter table products add column if not exists importer text;
alter table products add column if not exists source text not null default 'phabis';
alter table products add column if not exists wp_id text unique;
alter table products add column if not exists wp_permalink text;
alter table products add column if not exists source_updated_at timestamptz;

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
);

create table if not exists catalog_settings (
  key text primary key,
  active_source text not null default 'phabis',
  updated_at timestamptz not null default now(),
  constraint catalog_settings_active_source_allowed check (active_source in ('phabis', 'wordpress'))
);

insert into catalog_settings (key, active_source)
values ('catalog', 'phabis')
on conflict (key) do nothing;

create table if not exists product_barcodes (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  phabis_id text not null,
  barcode text not null,
  created_at timestamptz not null default now(),
  unique(phabis_id, barcode)
);

create table if not exists product_ecommerce_metadata (
  product_id uuid primary key references products(id) on delete cascade,
  custom_title text,
  custom_description text,
  custom_manufacturer text,
  seo_title text,
  seo_description text,
  custom_image_url text,
  badge text,
  is_featured boolean not null default false,
  featured_section text,
  sort_order integer not null default 0,
  is_hidden boolean not null default true,
  webshop_price numeric(12,2),
  is_on_sale boolean not null default false,
  sale_price numeric(12,2),
  sale_source text,
  sale_start_date timestamptz,
  sale_end_date timestamptz,
  updated_at timestamptz not null default now()
);

alter table product_ecommerce_metadata
  alter column sale_price type numeric(12,2) using sale_price::numeric;
alter table product_ecommerce_metadata add column if not exists custom_manufacturer text;
alter table product_ecommerce_metadata add column if not exists webshop_price numeric(12,2);
alter table product_ecommerce_metadata add column if not exists sale_source text;

update product_ecommerce_metadata
set sale_source = 'manual'
where sale_source is null and is_on_sale = true;

create table if not exists wordpress_phabis_mappings (
  wp_id text primary key,
  phabis_id text not null unique,
  product_id uuid not null references products(id) on delete cascade,
  wordpress_name text not null,
  client_note text,
  mapped_at timestamptz not null default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  email text,
  address text not null,
  city text not null,
  postal_code text,
  payment_method text not null default 'pouzecem',
  delivery_price numeric(12,2) not null default 0,
  subtotal numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  status text not null default 'new',
  note text,
  marketing_consent boolean not null default false,
  access_token_hash text,
  payspot_order_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table orders
  alter column delivery_price type numeric(12,2) using delivery_price::numeric,
  alter column subtotal type numeric(12,2) using subtotal::numeric,
  alter column total type numeric(12,2) using total::numeric;

alter table orders add column if not exists access_token_hash text;
alter table orders add column if not exists payspot_order_id text;
alter table orders add column if not exists marketing_consent boolean not null default false;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'orders_payspot_order_id_length') then
    alter table orders add constraint orders_payspot_order_id_length
      check (payspot_order_id is null or char_length(payspot_order_id) <= 20);
  end if;
end;
$$;

create unique index if not exists orders_payspot_order_id_unique_idx
  on orders(payspot_order_id)
  where payspot_order_id is not null;

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id uuid references products(id),
  product_name_snapshot text not null,
  sku_snapshot text,
  price_snapshot numeric(12,2) not null,
  quantity numeric(12,3) not null default 1
);

alter table order_items
  alter column price_snapshot type numeric(12,2) using price_snapshot::numeric,
  alter column quantity type numeric(12,3) using quantity::numeric;

create table if not exists payment_transactions (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  provider text not null default 'payspot',
  provider_order_id text not null,
  payment_type text not null default 'card',
  transaction_id text,
  shop_id text,
  terminal_id text,
  authorization_number text,
  amount numeric(12,2) not null,
  currency text not null default '941',
  result text not null,
  transaction_status text,
  transaction_date text,
  masked_pan text,
  card_brand text,
  raw_callback jsonb not null default '{}'::jsonb,
  hash_verified boolean not null default false,
  email_sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(provider, provider_order_id)
);

alter table payment_transactions
  alter column amount type numeric(12,2) using amount::numeric;
alter table payment_transactions add column if not exists payment_type text not null default 'card';

create table if not exists sync_logs (
  id uuid primary key default gen_random_uuid(),
  source text not null default 'phabis',
  status text not null,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  imported_count integer not null default 0,
  updated_count integer not null default 0,
  failed_count integer not null default 0,
  error_message text
);

create table if not exists phabis_sync_state (
  key text primary key,
  cursor_offset integer not null default 0,
  batch_size integer not null default 5000,
  is_complete boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists homepage_sections (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  title text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists homepage_section_items (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references homepage_sections(id) on delete cascade,
  product_id uuid not null references products(id) on delete cascade,
  sort_order integer not null default 0,
  unique(section_id, product_id)
);

create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_set_updated_at on products;
create trigger products_set_updated_at
before update on products
for each row execute function set_updated_at();

drop trigger if exists product_ecommerce_metadata_set_updated_at on product_ecommerce_metadata;
create trigger product_ecommerce_metadata_set_updated_at
before update on product_ecommerce_metadata
for each row execute function set_updated_at();

drop trigger if exists orders_set_updated_at on orders;
create trigger orders_set_updated_at
before update on orders
for each row execute function set_updated_at();

drop trigger if exists payment_transactions_set_updated_at on payment_transactions;
create trigger payment_transactions_set_updated_at
before update on payment_transactions
for each row execute function set_updated_at();

drop trigger if exists homepage_sections_set_updated_at on homepage_sections;
create trigger homepage_sections_set_updated_at
before update on homepage_sections
for each row execute function set_updated_at();

drop trigger if exists phabis_sync_state_set_updated_at on phabis_sync_state;
create trigger phabis_sync_state_set_updated_at
before update on phabis_sync_state
for each row execute function set_updated_at();

drop trigger if exists catalog_settings_set_updated_at on catalog_settings;
create trigger catalog_settings_set_updated_at
before update on catalog_settings
for each row execute function set_updated_at();

alter table orders drop constraint if exists orders_status_allowed;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'products_price_non_negative') then
    alter table products add constraint products_price_non_negative check (price >= 0);
  end if;

  if not exists (select 1 from pg_constraint where conname = 'products_stock_non_negative') then
    alter table products add constraint products_stock_non_negative check (stock >= 0);
  end if;

  if not exists (select 1 from pg_constraint where conname = 'product_metadata_sale_price_non_negative') then
    alter table product_ecommerce_metadata add constraint product_metadata_sale_price_non_negative check (sale_price is null or sale_price >= 0);
  end if;

  if not exists (select 1 from pg_constraint where conname = 'product_metadata_webshop_price_non_negative') then
    alter table product_ecommerce_metadata add constraint product_metadata_webshop_price_non_negative check (webshop_price is null or webshop_price >= 0);
  end if;

  if not exists (select 1 from pg_constraint where conname = 'product_metadata_sale_source_allowed') then
    alter table product_ecommerce_metadata add constraint product_metadata_sale_source_allowed check (
      sale_source is null or sale_source in ('manual', 'phabis')
    );
  end if;

  if not exists (select 1 from pg_constraint where conname = 'product_metadata_sale_dates_order') then
    alter table product_ecommerce_metadata add constraint product_metadata_sale_dates_order check (
      sale_start_date is null or sale_end_date is null or sale_start_date <= sale_end_date
    );
  end if;

  if not exists (select 1 from pg_constraint where conname = 'orders_amounts_non_negative') then
    alter table orders add constraint orders_amounts_non_negative check (
      delivery_price >= 0 and subtotal >= 0 and total >= 0
    );
  end if;

  if not exists (select 1 from pg_constraint where conname = 'orders_status_allowed') then
    alter table orders add constraint orders_status_allowed check (
      status in ('new', 'payment_pending', 'paid', 'payment_failed', 'confirmed', 'processing', 'packed', 'ready', 'sent', 'shipped', 'completed', 'cancelled')
    );
  end if;

  if not exists (select 1 from pg_constraint where conname = 'orders_payment_method_allowed') then
    alter table orders add constraint orders_payment_method_allowed check (
      payment_method in ('pouzecem', 'kartica')
    );
  end if;

  if not exists (select 1 from pg_constraint where conname = 'order_items_price_quantity_positive') then
    alter table order_items add constraint order_items_price_quantity_positive check (
      price_snapshot >= 0 and quantity > 0
    );
  end if;

  if not exists (select 1 from pg_constraint where conname = 'payment_transactions_amount_non_negative') then
    alter table payment_transactions add constraint payment_transactions_amount_non_negative check (amount >= 0);
  end if;

  if not exists (select 1 from pg_constraint where conname = 'payment_transactions_payment_type_allowed') then
    alter table payment_transactions add constraint payment_transactions_payment_type_allowed check (
      payment_type in ('card', 'ips', 'emoney')
    );
  end if;

  if not exists (select 1 from pg_constraint where conname = 'sync_logs_status_allowed') then
    alter table sync_logs add constraint sync_logs_status_allowed check (
      status in ('started', 'success', 'partial_success', 'failed')
    );
  end if;
end;
$$;

create index if not exists products_category_idx on products(category);
create index if not exists products_barcode_idx on products(barcode);
create index if not exists products_is_active_idx on products(is_active);
create index if not exists products_phabis_id_idx on products(phabis_id);
create index if not exists products_sku_idx on products(sku);
create index if not exists products_source_idx on products(source);
create index if not exists products_updated_at_idx on products(updated_at desc);
create index if not exists product_barcodes_product_id_idx on product_barcodes(product_id);
create index if not exists product_barcodes_barcode_idx on product_barcodes(barcode);
create index if not exists product_metadata_featured_idx on product_ecommerce_metadata(is_featured, featured_section);
create index if not exists product_metadata_hidden_idx on product_ecommerce_metadata(is_hidden);
create index if not exists product_metadata_sale_idx on product_ecommerce_metadata(is_on_sale, sale_start_date, sale_end_date);
create index if not exists wordpress_phabis_mappings_product_id_idx on wordpress_phabis_mappings(product_id);
create index if not exists orders_status_idx on orders(status);
create index if not exists orders_created_at_idx on orders(created_at desc);
create index if not exists order_items_order_id_idx on order_items(order_id);
create index if not exists payment_transactions_order_id_idx on payment_transactions(order_id);
create unique index if not exists payment_transactions_transaction_id_unique_idx
  on payment_transactions(provider, transaction_id)
  where transaction_id is not null;
create index if not exists phabis_sync_state_updated_at_idx on phabis_sync_state(updated_at desc);
create index if not exists homepage_section_items_section_sort_idx on homepage_section_items(section_id, sort_order);
create index if not exists sync_logs_started_at_idx on sync_logs(started_at desc);

alter table products enable row level security;
alter table product_barcodes enable row level security;
alter table product_ecommerce_metadata enable row level security;
alter table wordpress_phabis_mappings enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table payment_transactions enable row level security;
alter table sync_logs enable row level security;
alter table phabis_sync_state enable row level security;
alter table homepage_sections enable row level security;
alter table homepage_section_items enable row level security;
alter table wordpress_products_raw enable row level security;
alter table catalog_settings enable row level security;

grant usage on schema public to anon, authenticated;
grant select on products, product_barcodes, product_ecommerce_metadata, homepage_sections, homepage_section_items, catalog_settings to anon, authenticated;

drop policy if exists "Public can read active products" on products;
create policy "Public can read active products"
on products for select
to anon, authenticated
using (
  is_active = true
  and source = (select active_source from catalog_settings where key = 'catalog')
);

drop policy if exists "Public can read active product barcodes" on product_barcodes;
create policy "Public can read active product barcodes"
on product_barcodes for select
to anon, authenticated
using (
  exists (
    select 1
    from products
    where products.id = product_barcodes.product_id
      and products.is_active = true
      and products.source = (select active_source from catalog_settings where key = 'catalog')
  )
);

drop policy if exists "Public can read visible product metadata" on product_ecommerce_metadata;
create policy "Public can read visible product metadata"
on product_ecommerce_metadata for select
to anon, authenticated
using (
  is_hidden = false
  and exists (
    select 1
    from products
    where products.id = product_ecommerce_metadata.product_id
      and products.is_active = true
      and products.source = (select active_source from catalog_settings where key = 'catalog')
  )
);

drop policy if exists "Public can read active homepage sections" on homepage_sections;
create policy "Public can read active homepage sections"
on homepage_sections for select
to anon, authenticated
using (is_active = true);

drop policy if exists "Public can read active homepage items" on homepage_section_items;
create policy "Public can read active homepage items"
on homepage_section_items for select
to anon, authenticated
using (
  exists (
    select 1
    from homepage_sections
    where homepage_sections.id = homepage_section_items.section_id
      and homepage_sections.is_active = true
  )
  and exists (
    select 1
    from products
    where products.id = homepage_section_items.product_id
      and products.is_active = true
      and products.source = (select active_source from catalog_settings where key = 'catalog')
  )
);

drop policy if exists "Public can read catalog settings" on catalog_settings;
create policy "Public can read catalog settings"
on catalog_settings for select
to anon, authenticated
using (key = 'catalog');

drop policy if exists "Public can read product images" on storage.objects;
create policy "Public can read product images"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'product-images');
