insert into products (id, sku, slug, name, description, category, manufacturer, price, stock, image_url, is_active)
values
  ('00000000-0000-4000-8000-000000000001', 'p1', 'vitamin-c-cink-30', 'Vitamin C + Cink 30 tableta', 'Dodatak ishrani za svakodnevnu nutritivnu podršku.', 'AKCIJE', 'Apotekar Select', 749, 12, '/images/vitamin-c-cink.jpg', true),
  ('00000000-0000-4000-8000-000000000002', 'p2', 'omega-3-softgel', 'Omega 3 softgel kapsule', 'Riblje ulje u praktičnim kapsulama za dnevnu rutinu.', 'ZDRAVLJE', 'NordWell', 1390, 8, '/images/omega-3.jpg', true),
  ('00000000-0000-4000-8000-000000000003', 'p3', 'spf-50-fluid', 'SPF 50 lagani fluid', 'Visoka zaštita od sunca, lagana tekstura za lice.', 'KRATKI ROKOVI', 'DermaCare', 1890, 6, '/images/spf50.jpg', true),
  ('00000000-0000-4000-8000-000000000004', 'p4', 'bebi-krema-pantenol', 'Bebi krema sa pantenolom', 'Nežna svakodnevna nega osetljive bebi kože.', 'MAME I BEBE', 'BabySoft', 620, 9, '/images/hyaluron-spf30.jpg', true),
  ('00000000-0000-4000-8000-000000000005', 'p5', 'digitalni-toplomer', 'Digitalni toplomer', 'Jednostavno merenje temperature za kućnu upotrebu.', 'MEDICINSKA OPREMA I APARATI', 'MediLine', 990, 5, '/images/termalna-voda.jpg', true),
  ('00000000-0000-4000-8000-000000000006', 'p6', 'probiotik-kapsule', 'Probiotik 10 kapsula', 'Probiotske kulture za period promenjene ishrane i putovanja.', 'KALBIOTIK SB', 'BioBalance', 1150, 7, '/images/vitamin-d3.jpg', true),
  ('00000000-0000-4000-8000-000000000007', 'p7', 'oralna-vodica', 'Vodica za ispiranje usta', 'Dopuna svakodnevnoj oralnoj higijeni, bez alkohola.', 'APOTEKA', 'FreshDent', 540, 10, '/images/kolagen.webp', true),
  ('00000000-0000-4000-8000-000000000008', 'p8', 'magnezijum-direkt', 'Magnezijum direkt kesice', 'Praktične kesice za aktivan dan i rutinu posle treninga.', 'ZDRAVLJE', 'ActiveLab', 820, 0, '/images/magnezijum.webp', false)
on conflict (sku) do update set
  name = excluded.name,
  description = excluded.description,
  category = excluded.category,
  manufacturer = excluded.manufacturer,
  price = excluded.price,
  stock = excluded.stock,
  image_url = excluded.image_url,
  is_active = excluded.is_active;

insert into product_ecommerce_metadata (product_id, badge, is_featured, featured_section, is_on_sale, sale_price, sort_order)
values
  ('00000000-0000-4000-8000-000000000001', '-17%', true, 'aktuelno', true, 749, 1),
  ('00000000-0000-4000-8000-000000000003', '-14%', true, 'najprodavaniji', true, 1890, 2),
  ('00000000-0000-4000-8000-000000000008', '-15%', false, null, true, 820, 3)
on conflict (product_id) do update set
  badge = excluded.badge,
  is_featured = excluded.is_featured,
  featured_section = excluded.featured_section,
  is_on_sale = excluded.is_on_sale,
  sale_price = excluded.sale_price,
  sort_order = excluded.sort_order;

insert into homepage_sections (key, title, sort_order)
values
  ('aktuelno', 'Aktuelno za vas', 1),
  ('najprodavaniji', 'Najprodavaniji proizvodi', 2)
on conflict (key) do update set title = excluded.title, sort_order = excluded.sort_order;
