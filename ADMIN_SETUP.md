# Admin, Supabase i Phabis

## Vercel / Supabase

1. U Vercel projektu otvori Storage / Marketplace.
2. Dodaj Supabase integraciju ili povezi postojeci Supabase projekat.
3. U Supabase SQL editoru izvrsi:
   - `supabase/schema.sql`
   - `supabase/cleanup-non-phabis-products.sql` jednom, ako postoje stari rucno uneti/demo proizvodi
4. U Vercel Environment Variables dodaj:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SECRET_KEY` ili `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_PASSWORD`
   - `ADMIN_AUTH_SECRET`
   - `CRON_SECRET`
   - `PHABIS_USERNAME`
   - `PHABIS_PASSWORD`
   - `PHABIS_TOKEN`
   - `PHABIS_PHARMACY_ID`

Opcione Phabis varijable:

- `PHABIS_BASE_URL` default je `https://proddataapi.phabis.rs/`
- `PHABIS_SYNC_LIMIT` default je `500`; za prvi test moze `20`, tada se povlaci najvise 20 artikala
- `PHABIS_INCLUDE_RX=true` samo ako apoteka eksplicitno zeli da Rx artikli budu aktivni u web katalogu
- `PHABIS_IMPORT_INACTIVE=true` samo ako treba importovati i neaktivne Phabis artikle; default je `false`

`SUPABASE_SECRET_KEY` / `SUPABASE_SERVICE_ROLE_KEY` mora ostati samo server-side env varijabla. Ne dodavati je kao public var.

## Admin panel

Ruta: `/admin`

Admin podrzava:

- pregled Phabis proizvoda i brzu izmenu ecommerce metadata
- upload slike artikla u Supabase Storage bucket `product-images`
- custom title, custom opis, SEO title, SEO description
- featured / hidden / sale flag
- akcijsku cenu i period akcije
- orders pregled i status
- sync logs i manual `Sync now`

## Phabis sync

Cron endpoint:

`/api/cron/phabis-sync`

Vercel cron poziva endpoint jednom dnevno prema `vercel.json`. Manual sync je dostupan na `/admin/sync`.

Phabis je jedini izvor istine za proizvode. Sync uklanja proizvode bez `phabis_id`, po defaultu preskace neaktivne Phabis artikle, deaktivira ranije importovane artikle koje sada vidi kao neaktivne, i osvezava barkodove za trenutno povucene artikle.

Implementirano mapiranje:

- `POST api/Authorize` za session token
- `GET ProductExtended` u `products`
- `GET Category` za naziv kategorije
- `GET Barcode` u `product_barcodes` i primarni `products.barcode`
- `GET PriceExtended/{pharmacyId}` u cenu i jedinicnu cenu
- `GET Stock/{pharmacyId}?ids=...` u lager
- `GET Leaflets` u akcijsku cenu i period akcije

`OrderCreate` nije potreban u trenutnoj fazi i nije povezan.

## Local fallback

Ako Supabase env varijable nisu postavljene lokalno, frontend i admin koriste postojece mock podatke iz `src/data/products.ts` samo kao development fallback. Kada je Supabase povezan, katalog se ne vraca na mock proizvode ako je Phabis import prazan.
