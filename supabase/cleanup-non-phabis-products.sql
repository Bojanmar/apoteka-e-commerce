-- Run once after confirming that Phabis is the only source of truth for products.
-- This removes manually seeded/imported products where phabis_id is null.

update order_items
set product_id = null
where product_id in (
  select id
  from products
  where phabis_id is null
);

delete from products
where phabis_id is null;
