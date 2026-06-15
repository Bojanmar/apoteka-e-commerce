alter table payment_transactions
  add column if not exists payment_type text not null default 'card';

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'payment_transactions_payment_type_allowed') then
    alter table payment_transactions add constraint payment_transactions_payment_type_allowed
      check (payment_type in ('card', 'ips', 'emoney'));
  end if;
end;
$$;
