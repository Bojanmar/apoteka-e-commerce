-- Keeps webshop pricing independent from Phabis catalog synchronization.
alter table product_ecommerce_metadata add column if not exists webshop_price numeric(12,2);
alter table product_ecommerce_metadata add column if not exists sale_source text;

-- Treat currently configured actions as intentional so the next sync cannot replace them.
update product_ecommerce_metadata
set sale_source = 'manual'
where sale_source is null and is_on_sale = true;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'product_metadata_webshop_price_non_negative') then
    alter table product_ecommerce_metadata add constraint product_metadata_webshop_price_non_negative
      check (webshop_price is null or webshop_price >= 0);
  end if;

  if not exists (select 1 from pg_constraint where conname = 'product_metadata_sale_source_allowed') then
    alter table product_ecommerce_metadata add constraint product_metadata_sale_source_allowed
      check (sale_source is null or sale_source in ('manual', 'phabis'));
  end if;
end;
$$;
