# Database Schema (Mobile Repair & Accessories Store)

Use migrations and foreign keys. Prices are stored in integer BDT (`৳`) to avoid floating-point math. Never expose private fields (`cost_price_bdt`, `internal_notes`, customer `phone`, or `repair_bookings` rows) to public queries.

## Core Tables

### `admin_roles`
- `user_id` (UUID, PK, references `auth.users`)
- `role` (`admin` | `staff`)
- `created_at`

### Accessories Pillar

#### `categories`
- `id` (UUID, PK)
- `name` (TEXT)
- `slug` (TEXT, UNIQUE)
- `description` (TEXT)
- `sort_order` (INT)
- `active` (BOOLEAN)
- `created_at`, `updated_at`

#### `products`
- `id` (UUID, PK)
- `category_id` (UUID, FK → `categories.id`)
- `name` (TEXT)
- `slug` (TEXT, UNIQUE)
- `brand` (TEXT)
- `description` (TEXT)
- `compatibility_tags` (TEXT[] — e.g. `['iPhone 15 Pro', 'MagSafe', 'USB-C']`)
- `warranty_text` (TEXT — verified warranty terms confirmed by the shop)
- `published` (BOOLEAN)
- `featured` (BOOLEAN)
- `created_at`, `updated_at`

#### `product_variants`
- `id` (UUID, PK)
- `product_id` (UUID, FK → `products.id`)
- `label` (TEXT — e.g. `'1.5m / Black'`, `'20W USB-C'`)
- `color` (TEXT, nullable)
- `compatibility_tags` (TEXT[] — variant-specific device compatibility tags)
- `sku` (TEXT, UNIQUE)
- `price_bdt` (INT — BDT `৳`)
- `compare_at_price_bdt` (INT, nullable)
- `stock_quantity` (INT)
- `active` (BOOLEAN)
- `created_at`, `updated_at`

#### `product_variant_costs` (Admin-only private table)
- `variant_id` (UUID, PK, FK → `product_variants.id`)
- `cost_price_bdt` (INT — restricted to admin via RLS)
- `updated_at`

#### `product_images`
- `id` (UUID, PK)
- `product_id` (UUID, FK → `products.id`)
- `variant_id` (UUID, FK → `product_variants.id`, nullable)
- `storage_path` (TEXT)
- `alt_text` (TEXT)
- `sort_order` (INT)

---

### Mobile Repair Pillar

#### `repair_services`
- `id` (UUID, PK)
- `device_brand` (TEXT — e.g. `Apple`, `Samsung`, `Xiaomi`)
- `device_model` (TEXT — e.g. `iPhone 14 Pro`, `Galaxy S23`)
- `issue_type` (TEXT — `Display`, `Battery`, `Charging Port`, `Motherboard/IC`, `Water Damage`, `Other`)
- `estimated_price_bdt` (INT, nullable — `NULL` when quote is confirmed after diagnosis)
- `is_quote_after_diagnosis` (BOOLEAN)
- `turnaround_time` (TEXT — e.g. `'2–3 hours'`, `'1–2 days'`)
- `warranty_days` (INT, nullable)
- `active` (BOOLEAN)
- `created_at`, `updated_at`

#### `repair_bookings`
- `id` (UUID, PK)
- `ticket_number` (TEXT, UNIQUE — e.g. `RPR-XXXXXX`)
- `customer_name` (TEXT)
- `phone` (TEXT — private; never exposed via public `SELECT` RLS)
- `device_brand` (TEXT)
- `device_model` (TEXT)
- `issue_type` (TEXT)
- `issue_notes` (TEXT, nullable)
- `estimated_price_bdt` (INT, nullable)
- `final_quote_bdt` (INT, nullable)
- `public_notes` (TEXT, nullable — safe status note shown on verified lookup)
- `internal_notes` (TEXT, nullable — private technician notes; admin/staff only)
- `status` (`received` | `diagnosing` | `repairing` | `ready` | `delivered` | `cancelled`)
- `created_at`, `updated_at`

---

### Orders Pillar (Upcoming Step)
- `orders`, `order_items`, `shipments` (see `002_*` migration when checkout is wired).

## RLS & Security Rules
- RLS is enabled on all tables.
- Public (`anon` / `authenticated`) `SELECT` is permitted only for `active` / `published` catalog items (`categories`, `products`, `product_variants`, `product_images`, `repair_services`).
- `product_variant_costs` is restricted exclusively to `admin` users.
- `repair_bookings` has **no public `SELECT` policy** so customer phone numbers and `internal_notes` cannot be queried directly; status lookups must go through a server-side endpoint verifying `ticket_number` + `phone`.
