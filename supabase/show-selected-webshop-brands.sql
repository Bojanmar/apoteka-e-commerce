-- Shows only selected brands/product lines on the webshop.
-- Admin panel will still list all Phabis products.
--
-- Run this in Supabase SQL editor after Phabis sync/import.

begin;

with selected_products as (
  select
    p.id,
    (
      replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%bivits%'
      or replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%dietpharm%'
      or replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), ' ', '') like '%strongnature%'
      or replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%vitalis%'
      or replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%alpska%'
      or replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%abela%'
      or replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%naturalab%'
      or replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%elementum%'
      or replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%krauterhof%'
    ) as should_show
  from products p
  where p.phabis_id is not null
)
insert into product_ecommerce_metadata (
  product_id,
  is_hidden,
  updated_at
)
select
  id,
  not should_show,
  now()
from selected_products
on conflict (product_id) do update set
  is_hidden = excluded.is_hidden,
  updated_at = now();

commit;

-- Verification: how many Phabis products are visible/hidden after the update.
select
  count(*) filter (where p.is_active = true and coalesce(m.is_hidden, false) = false) as visible_active_products,
  count(*) filter (where coalesce(m.is_hidden, false) = true) as hidden_products,
  count(*) as total_phabis_products
from products p
left join product_ecommerce_metadata m on m.product_id = p.id
where p.phabis_id is not null;

-- Verification: visible active products grouped by detected brand/product line.
select
  case
    when replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%bivits%' then 'bivits'
    when replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%dietpharm%' then 'dietpharm'
    when replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), ' ', '') like '%strongnature%' then 'strongNature'
    when replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%vitalis%' then 'Vitalis'
    when replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%alpska%' then 'Alpska krema i balzam'
    when replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%abela%' then 'Abela'
    when replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%naturalab%' then 'Naturalab'
    when replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%elementum%' then 'Elementum'
    when replace(lower(concat_ws(' ', p.name, p.manufacturer, p.description)), chr(228), 'a') like '%krauterhof%' then 'Krauterhof'
    else 'other'
  end as selected_group,
  count(*) as product_count
from products p
left join product_ecommerce_metadata m on m.product_id = p.id
where
  p.phabis_id is not null
  and p.is_active = true
  and coalesce(m.is_hidden, false) = false
group by selected_group
order by selected_group;

