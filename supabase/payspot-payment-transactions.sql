alter table orders add column if not exists access_token_hash text;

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

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'payment_transactions_payment_type_allowed') then
    alter table payment_transactions add constraint payment_transactions_payment_type_allowed
      check (payment_type in ('card', 'ips', 'emoney'));
  end if;
end;
$$;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'payment_transactions_amount_non_negative') then
    alter table payment_transactions add constraint payment_transactions_amount_non_negative check (amount >= 0);
  end if;
end;
$$;

drop trigger if exists payment_transactions_set_updated_at on payment_transactions;
create trigger payment_transactions_set_updated_at
before update on payment_transactions
for each row execute function set_updated_at();

create index if not exists payment_transactions_order_id_idx on payment_transactions(order_id);
create unique index if not exists payment_transactions_transaction_id_unique_idx
  on payment_transactions(provider, transaction_id)
  where transaction_id is not null;

alter table payment_transactions enable row level security;
