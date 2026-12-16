-- 001_initial_schema.sql
-- Mobile Repair & Mobile Accessories Store (Bangladesh, Currency: BDT)
-- Initial schema + Row-Level Security (RLS) policies

create extension if not exists "pgcrypto";

-- ============================================================================
-- 1. Admin Roles
-- ============================================================================
create table if not exists public.admin_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('admin', 'staff')),
  created_at timestamptz not null default now()
);

alter table public.admin_roles enable row level security;

create or replace function public.is_staff_or_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_roles
    where user_id = auth.uid()
      and role in ('admin', 'staff')
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_roles
    where user_id = auth.uid()
      and role = 'admin'
  );
$$;

create policy "Admins can view admin_roles"
  on public.admin_roles
  for select
  to authenticated
  using (public.is_admin() or user_id = auth.uid());

create policy "Admins can manage admin_roles"
  on public.admin_roles
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ============================================================================
-- 2. Accessories Catalog: categories, products, product_variants, images
-- ============================================================================
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  sort_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories (id) on delete restrict,
  name text not null,
  slug text not null unique,
  brand text not null,
  description text not null default '',
  compatibility_tags text[] not null default '{}',
  warranty_text text not null default '',
  published boolean not null default false,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_category on public.products (category_id);
create index if not exists idx_products_compatibility on public.products using gin (compatibility_tags);

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  label text not null,
  color text,
  compatibility_tags text[] not null default '{}',
  sku text not null unique,
  price_bdt integer not null check (price_bdt >= 0),
  compare_at_price_bdt integer check (compare_at_price_bdt is null or compare_at_price_bdt >= 0),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_product_variants_product on public.product_variants (product_id);
create index if not exists idx_product_variants_compatibility on public.product_variants using gin (compatibility_tags);

-- Separate admin-only cost table so cost_price_bdt is never exposed via public queries
create table if not exists public.product_variant_costs (
  variant_id uuid primary key references public.product_variants (id) on delete cascade,
  cost_price_bdt integer not null check (cost_price_bdt >= 0),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  variant_id uuid references public.product_variants (id) on delete set null,
  storage_path text not null,
  image_url text,
  alt_text text not null default '',
  sort_order integer not null default 0
);

create index if not exists idx_product_images_product on public.product_images (product_id);

-- Enable RLS on Accessories tables
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_variant_costs enable row level security;
alter table public.product_images enable row level security;

-- Public read policies (active/published only)
create policy "Public can read active categories"
  on public.categories
  for select
  to anon, authenticated
  using (active = true or public.is_staff_or_admin());

create policy "Public can read published products"
  on public.products
  for select
  to anon, authenticated
  using (published = true or public.is_staff_or_admin());

create policy "Public can read active variants of published products"
  on public.product_variants
  for select
  to anon, authenticated
  using (
    (
      active = true
      and exists (
        select 1 from public.products p
        where p.id = product_variants.product_id
          and p.published = true
      )
    )
    or public.is_staff_or_admin()
  );

create policy "Public can read images of published products"
  on public.product_images
  for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.products p
      where p.id = product_images.product_id
        and p.published = true
    )
    or public.is_staff_or_admin()
  );

-- Admin write policies for catalog
create policy "Staff/Admin can manage categories"
  on public.categories
  for all
  to authenticated
  using (public.is_staff_or_admin())
  with check (public.is_staff_or_admin());

create policy "Staff/Admin can manage products"
  on public.products
  for all
  to authenticated
  using (public.is_staff_or_admin())
  with check (public.is_staff_or_admin());

create policy "Staff/Admin can manage product_variants"
  on public.product_variants
  for all
  to authenticated
  using (public.is_staff_or_admin())
  with check (public.is_staff_or_admin());

create policy "Staff/Admin can manage product_images"
  on public.product_images
  for all
  to authenticated
  using (public.is_staff_or_admin())
  with check (public.is_staff_or_admin());

-- Strict admin-only access for cost prices
create policy "Only admins can read or manage variant costs"
  on public.product_variant_costs
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ============================================================================
-- 3. Mobile Repair: repair_services & repair_bookings
-- ============================================================================
create table if not exists public.repair_services (
  id uuid primary key default gen_random_uuid(),
  device_brand text not null,
  device_model text not null,
  issue_type text not null check (
    issue_type in (
      'Display',
      'Battery',
      'Charging Port',
      'Motherboard/IC',
      'Water Damage',
      'Other'
    )
  ),
  estimated_price_bdt integer check (estimated_price_bdt is null or estimated_price_bdt >= 0),
  is_quote_after_diagnosis boolean not null default false,
  turnaround_time text not null,
  warranty_days integer check (warranty_days is null or warranty_days >= 0),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (device_brand, device_model, issue_type)
);

create index if not exists idx_repair_services_brand_model on public.repair_services (device_brand, device_model);

create table if not exists public.repair_bookings (
  id uuid primary key default gen_random_uuid(),
  ticket_number text not null unique,
  customer_name text not null,
  phone text not null,
  device_brand text not null,
  device_model text not null,
  issue_type text not null,
  issue_notes text,
  estimated_price_bdt integer check (estimated_price_bdt is null or estimated_price_bdt >= 0),
  final_quote_bdt integer check (final_quote_bdt is null or final_quote_bdt >= 0),
  public_notes text,
  internal_notes text,
  status text not null default 'received' check (
    status in ('received', 'diagnosing', 'repairing', 'ready', 'delivered', 'cancelled')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_repair_bookings_ticket on public.repair_bookings (ticket_number);
create index if not exists idx_repair_bookings_status on public.repair_bookings (status);

alter table public.repair_services enable row level security;
alter table public.repair_bookings enable row level security;

-- Public can read active repair service estimates
create policy "Public can read active repair_services"
  on public.repair_services
  for select
  to anon, authenticated
  using (active = true or public.is_staff_or_admin());

create policy "Staff/Admin can manage repair_services"
  on public.repair_services
  for all
  to authenticated
  using (public.is_staff_or_admin())
  with check (public.is_staff_or_admin());

-- Repair Bookings RLS:
-- NO public SELECT policy: customer phone and internal_notes are never readable publicly.
-- Public can submit a new booking with initial status = 'received' and null internal/final fields.
create policy "Public can create repair booking"
  on public.repair_bookings
  for insert
  to anon, authenticated
  with check (
    status = 'received'
    and final_quote_bdt is null
    and internal_notes is null
  );

create policy "Staff/Admin can read and manage repair_bookings"
  on public.repair_bookings
  for all
  to authenticated
  using (public.is_staff_or_admin())
  with check (public.is_staff_or_admin());

-- ============================================================================
-- 4. Accessory Orders: orders & order_items
-- ============================================================================
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_name text not null,
  customer_phone text not null,
  delivery_area text not null check (delivery_area in ('inside_dhaka', 'outside_dhaka')),
  delivery_address text not null,
  customer_note text,
  subtotal_bdt integer not null check (subtotal_bdt >= 0),
  delivery_fee_bdt integer not null check (delivery_fee_bdt >= 0),
  grand_total_bdt integer not null check (grand_total_bdt >= 0),
  payment_method text not null default 'cod' check (payment_method in ('cod')),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'paid', 'refunded')),
  order_status text not null default 'pending' check (
    order_status in ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')
  ),
  courier_name text,
  tracking_number text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_orders_number on public.orders (order_number);
create index if not exists idx_orders_status on public.orders (order_status);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  variant_id uuid references public.product_variants (id) on delete set null,
  product_name_snapshot text not null,
  variant_label_snapshot text not null,
  unit_price_bdt integer not null check (unit_price_bdt >= 0),
  quantity integer not null check (quantity > 0),
  line_total_bdt integer not null check (line_total_bdt >= 0)
);

create index if not exists idx_order_items_order on public.order_items (order_id);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "Staff/Admin can manage orders"
  on public.orders
  for all
  to authenticated
  using (public.is_staff_or_admin())
  with check (public.is_staff_or_admin());

create policy "Staff/Admin can manage order_items"
  on public.order_items
  for all
  to authenticated
  using (public.is_staff_or_admin())
  with check (public.is_staff_or_admin());
