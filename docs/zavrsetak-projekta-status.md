# Status zavrsetka e-commerce projekta

## Uradjeno

- Phabis sync je povezan i radi kroz admin panel i cron endpoint.
- Admin panel ima pregled proizvoda, vidljivost na webshopu, kategoriju, featured status, slike, opise i akcijske cene.
- Povucene su slike sa starog sajta i dostupne su u Supabase Storage picker-u.
- Checkout za placanje pouzecem kreira porudzbinu u bazi.
- Posle uspesne porudzbine kupac ide na `/porudzbina-uspesna` i korpa se prazni.
- Dodata je server-side validacija checkout polja.
- Dodata je SMTP email logika za slanje potvrde kupcu i obavestenja apoteci.
- Karticno placanje je privremeno deaktivirano i oznaceno kao uskoro.
- Dodate su osnovne stranice: uslovi kupovine, politika privatnosti, dostava i placanje, reklamacije i povracaj.
- Kalbiotik stranica koristi sliku `public/kalbiotik.jpg`.
- Supabase schema je prosirena za statuse potrebne za buduci Payspot tok.
- Dodata je osnovna SEO optimizacija: metadata template, canonical URL-ovi, OpenGraph/Twitter tagovi, robots, sitemap i schema.org podaci za apoteku i proizvode.

## Ceka se

- Domen kredencijali i provera da li postoji placen domain email.
- SMTP podaci ili Google App Password za email `apotekaronline@gmail.com`, odnosno domain email kada bude spreman.
- Payspot dokumentacija i kredencijali.
- Potvrda finalne liste proizvoda, cena, kategorija, slika i opisa.
- Finalni tekst za Kalbiotik stranicu.
- Finalna pravna potvrda tekstova za uslove, privatnost, dostavu i reklamacije.

## Sledeci tehnicki koraci

- Dodati produkcione email env varijable na Vercel.
- Testirati realnu porudzbinu pouzecem i proveriti email isporuku kupcu i apoteci.
- Kada stigne Payspot, implementirati payment init i callback/webhook.
- Kada se poveze domen, proveriti DNS, HTTPS, canonical/meta podatke i email deliverability.
- Posle povezivanja domena dodati `NEXT_PUBLIC_SITE_URL=https://apotekar-online.rs` na Vercel ako vec nije postavljen.
- Proci finalni QA na produkcionom domenu: katalog, proizvod, korpa, checkout, admin i mobilni prikaz.
