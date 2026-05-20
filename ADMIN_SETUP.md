# Admin, Supabase i Phabis priprema

## Vercel / Supabase

Možeš krenuti sa Supabase free tier kroz Vercel Marketplace, pa kasnije preći na plaćeni plan ako poraste usage.

1. U Vercel projektu otvori **Storage / Marketplace**.
2. Dodaj **Supabase** integraciju ili poveži postojeći Supabase projekat.
3. U Supabase SQL editoru izvrši:
   - `supabase/schema.sql`
   - opciono `supabase/seed-demo-products.sql`
4. U Vercel Environment Variables dodaj:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SECRET_KEY` ili `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_PASSWORD`
   - `ADMIN_AUTH_SECRET`
   - `CRON_SECRET`

`SUPABASE_SECRET_KEY` / `SUPABASE_SERVICE_ROLE_KEY` mora ostati samo server-side env varijabla. Ne dodavati je kao public var.
Ako admin prikazuje "Supabase aktivan", ali proizvodi ostaju prazni dok ih Supabase Table Editor vidi,
najcesci uzrok je da secret/service role key nije stvarno popunjen ili je greškom upisan anon/publishable key.

## Admin panel

Ruta: `/admin`

Phase 1 admin podržava:
- products metadata pregled i brzu izmenu
- featured / hidden / sale flag
- orders pregled i status
- sync logs prikaz
- placeholder cron endpoint za budući Phabis sync

## Phabis sync

Cron endpoint je spreman na:

`/api/cron/phabis-sync`

Trenutno samo zapisuje `skipped` sync log jer Phabis API dokumentacija i kredencijali još nisu dostupni.

Kada stigne Phabis dokumentacija, treba implementirati:
- `phabisClient`
- mapiranje Phabis proizvoda u `products`
- upsert logiku
- error handling po proizvodu
- manual "Sync now" akciju

## Local fallback

Ako Supabase env varijable nisu postavljene, frontend i admin koriste postojeće mock podatke iz `src/data/products.ts`.
