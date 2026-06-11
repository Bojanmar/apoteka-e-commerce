create table if not exists wordpress_phabis_mappings (
  wp_id text primary key,
  phabis_id text not null unique,
  product_id uuid not null references products(id) on delete cascade,
  wordpress_name text not null,
  client_note text,
  mapped_at timestamptz not null default now()
);

create index if not exists wordpress_phabis_mappings_product_id_idx
  on wordpress_phabis_mappings(product_id);

alter table wordpress_phabis_mappings enable row level security;
