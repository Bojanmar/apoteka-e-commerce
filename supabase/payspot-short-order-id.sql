alter table orders add column if not exists payspot_order_id text;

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
