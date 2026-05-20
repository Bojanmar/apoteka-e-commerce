create extension if not exists "pgcrypto";

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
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
  slug text unique not null,
  name text not null,
  description text,
  category text,
  manufacturer text,
  price integer not null default 0,
  stock integer not null default 0,
  image_url text,
  is_active boolean not null default true,
  last_synced_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists product_ecommerce_metadata (
  product_id uuid primary key references products(id) on delete cascade,
  custom_title text,
  custom_description text,
  seo_title text,
  seo_description text,
  custom_image_url text,
  badge text,
  is_featured boolean not null default false,
  featured_section text,
  sort_order integer not null default 0,
  is_hidden boolean not null default false,
  is_on_sale boolean not null default false,
  sale_price integer,
  sale_start_date timestamptz,
  sale_end_date timestamptz,
  updated_at timestamptz not null default now()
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
  delivery_price integer not null default 0,
  subtotal integer not null default 0,
  total integer not null default 0,
  status text not null default 'new',
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id uuid references products(id),
  product_name_snapshot text not null,
  sku_snapshot text,
  price_snapshot integer not null,
  quantity integer not null default 1
);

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

create index if not exists products_category_idx on products(category);
create index if not exists products_barcode_idx on products(barcode);
create index if not exists products_is_active_idx on products(is_active);
create index if not exists product_metadata_featured_idx on product_ecommerce_metadata(is_featured, featured_section);
create index if not exists orders_status_idx on orders(status);
create index if not exists orders_created_at_idx on orders(created_at desc);
create index if not exists sync_logs_started_at_idx on sync_logs(started_at desc);
