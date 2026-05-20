-- Optional performance indexes for large Phabis catalogs.
-- Run this separately from schema.sql if product search becomes slow.
-- On a large table this can take longer than the Supabase SQL Editor timeout.

create extension if not exists "pg_trgm";

create index if not exists products_search_trgm_idx on products using gin (
  lower(
    coalesce(name, '') || ' ' ||
    coalesce(sku, '') || ' ' ||
    coalesce(barcode, '') || ' ' ||
    coalesce(manufacturer, '') || ' ' ||
    coalesce(category, '')
  ) gin_trgm_ops
);
