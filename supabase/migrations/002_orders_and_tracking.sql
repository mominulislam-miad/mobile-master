-- 002_orders_and_tracking.sql
-- Accessory Orders, Order Items, and Shipments with RLS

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

-- NO public SELECT policy on orders/order_items so customer phone and address remain private.
-- Order creation and tracking lookups run through validated server-side routes.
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
