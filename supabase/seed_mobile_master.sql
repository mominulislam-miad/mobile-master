-- Starter catalogue for MOBILE MASTER, Khulna.
-- Prices and stock are indicative launch values; verify them against physical inventory
-- before making the catalogue live. This script is safe to re-run.

insert into public.categories (id, name, slug, description, sort_order, active)
values
  ('10000000-0000-4000-8000-000000000001', 'Mobile Repair', 'mobile-repair', 'Smartphone display, battery, charging port, and board-level repair services.', 1, true),
  ('10000000-0000-4000-8000-000000000002', 'Phone Unlock', 'phone-unlock', 'Country, FRP, and carrier/network unlock enquiries subject to device eligibility.', 2, true),
  ('10000000-0000-4000-8000-000000000003', 'Chargers & Cables', 'chargers-cables', 'Wall chargers and charging/data cables for compatible smartphones.', 3, true),
  ('10000000-0000-4000-8000-000000000004', 'Cases & Protectors', 'cases-protectors', 'Protective cases and screen protection for supported phone models.', 4, true),
  ('10000000-0000-4000-8000-000000000005', 'Audio & Earbuds', 'audio-earbuds', 'Wired audio and wireless earbuds for compatible devices.', 5, true)
on conflict do nothing;

insert into public.repair_services
  (id, device_brand, device_model, issue_type, estimated_price_bdt, is_quote_after_diagnosis, turnaround_time, warranty_days, active)
values
  ('20000000-0000-4000-8000-000000000001', 'Apple', 'iPhone 13', 'Display', 8500, false, '3–5 hours', null, true),
  ('20000000-0000-4000-8000-000000000002', 'Apple', 'iPhone 13', 'Battery', 3500, false, '1–2 hours', null, true),
  ('20000000-0000-4000-8000-000000000003', 'Apple', 'iPhone 13', 'Charging Port', 2500, false, '2–4 hours', null, true),
  ('20000000-0000-4000-8000-000000000004', 'Apple', 'iPhone 13', 'Motherboard/IC', null, true, '1–3 working days after diagnosis', null, true),
  ('20000000-0000-4000-8000-000000000005', 'Samsung', 'Galaxy A-series (model confirmation required)', 'Display', 4500, false, '3–6 hours', null, true),
  ('20000000-0000-4000-8000-000000000006', 'Samsung', 'Galaxy A-series (model confirmation required)', 'Battery', 2200, false, '1–2 hours', null, true),
  ('20000000-0000-4000-8000-000000000007', 'Xiaomi', 'Redmi Note 13 (model confirmation required)', 'Charging Port', 1500, false, '2–4 hours', null, true),
  -- The existing schema has no dedicated unlock service type. Unlock offerings are
  -- represented as Other issues with explicit Phone Unlock brand/model labels.
  ('20000000-0000-4000-8000-000000000008', 'Phone Unlock', 'Country / Region Unlock', 'Other', 1200, true, '1–3 working days after eligibility check', null, true),
  ('20000000-0000-4000-8000-000000000009', 'Phone Unlock', 'FRP Lock Service', 'Other', 1000, true, 'Same day to 2 working days after eligibility check', null, true),
  ('20000000-0000-4000-8000-000000000010', 'Phone Unlock', 'Carrier / Network Unlock', 'Other', 1500, true, '1–5 working days after eligibility check', null, true)
on conflict do nothing;

insert into public.products
  (id, category_id, name, slug, brand, description, compatibility_tags, warranty_text, published, featured)
values
  ('30000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000003', '20W USB-C PD Wall Charger', '20w-usb-c-pd-wall-charger', 'Generic', 'Compact USB-C Power Delivery wall charger. Confirm supported charging protocol and device compatibility before purchase.', array['USB-C phones', 'iPhone 15 series', 'Samsung Galaxy', 'Android'], 'Shop-confirmed replacement terms', true, true),
  ('30000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000003', 'USB-C to USB-C Braided Cable', 'usb-c-to-usb-c-braided-cable', 'Generic', 'Braided USB-C charging and data cable. Power delivery depends on the connected charger and device.', array['USB-C phones', 'USB-C tablets', 'Samsung Galaxy', 'Xiaomi'], 'Shop-confirmed replacement terms', true, true),
  ('30000000-0000-4000-8000-000000000003', '10000000-0000-4000-8000-000000000004', 'Clear Protective Phone Case', 'clear-protective-phone-case', 'Generic', 'Transparent protective case. Select the exact device model before ordering.', array['Model-specific fit', 'iPhone', 'Samsung Galaxy', 'Xiaomi Redmi'], 'Fit checked before sale', true, true),
  ('30000000-0000-4000-8000-000000000004', '10000000-0000-4000-8000-000000000004', 'Tempered Glass Screen Protector', 'tempered-glass-screen-protector', 'Generic', 'Tempered glass screen protector; exact model fit must be confirmed before installation or dispatch.', array['Model-specific fit', 'iPhone', 'Samsung Galaxy', 'Xiaomi Redmi'], 'Fit checked before sale', true, false),
  ('30000000-0000-4000-8000-000000000005', '10000000-0000-4000-8000-000000000005', 'USB-C Wired Earphones', 'usb-c-wired-earphones', 'Generic', 'Wired earphones with USB-C connector. Compatibility depends on handset USB-C audio support.', array['USB-C audio', 'Android', 'USB-C phones'], 'Shop-confirmed replacement terms', true, false)
on conflict do nothing;

insert into public.product_variants
  (id, product_id, label, color, compatibility_tags, sku, price_bdt, compare_at_price_bdt, stock_quantity, active)
values
  ('40000000-0000-4000-8000-000000000001', '30000000-0000-4000-8000-000000000001', '20W / White', 'White', array['USB-C phones', 'iPhone 15 series', 'Samsung Galaxy', 'Android'], 'MM-CHG-20W-WHT', 850, null, 12, true),
  ('40000000-0000-4000-8000-000000000002', '30000000-0000-4000-8000-000000000002', '1 metre / Black', 'Black', array['USB-C phones', 'USB-C tablets', 'Samsung Galaxy', 'Xiaomi'], 'MM-CBL-USBC-1M-BLK', 250, null, 20, true),
  ('40000000-0000-4000-8000-000000000003', '30000000-0000-4000-8000-000000000003', 'Clear / iPhone 13', 'Clear', array['iPhone 13'], 'MM-CASE-IP13-CLR', 350, null, 8, true),
  ('40000000-0000-4000-8000-000000000004', '30000000-0000-4000-8000-000000000004', 'Clear / Samsung Galaxy A-series', 'Clear', array['Samsung Galaxy A-series'], 'MM-TG-SAM-A-CLR', 180, null, 15, true),
  ('40000000-0000-4000-8000-000000000005', '30000000-0000-4000-8000-000000000005', 'USB-C / Black', 'Black', array['USB-C audio', 'Android'], 'MM-AUD-USBC-BLK', 450, null, 10, true)
on conflict do nothing;
