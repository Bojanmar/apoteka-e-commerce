-- Hides every Phabis product from the public webshop while keeping products in admin.
-- Admin can show selected products later by setting product_ecommerce_metadata.is_hidden = false.

begin;

alter table product_ecommerce_metadata
  alter column is_hidden set default true;

insert into product_ecommerce_metadata (
  product_id,
  is_hidden,
  updated_at
)
select
  id,
  true,
  now()
from products
where phabis_id is not null
on conflict (product_id) do update set
  is_hidden = true,
  updated_at = now();

commit;

select
  count(*) filter (where p.is_active = true and m.is_hidden = false) as visible_active_products,
  count(*) filter (where coalesce(m.is_hidden, true) = true) as hidden_products,
  count(*) as total_phabis_products
from products p
left join product_ecommerce_metadata m on m.product_id = p.id
where p.phabis_id is not null;
