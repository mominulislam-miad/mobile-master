-- Ensure the repair estimator, Phone Unlock entries, and repair bookings have
-- the columns expected by the application. Safe to re-run in Supabase SQL Editor.
-- Run after 001_initial_schema.sql (which defines is_staff_or_admin()).

create extension if not exists pgcrypto;

create table if not exists public.repair_services (
  id uuid primary key default gen_random_uuid(),
  device_brand text not null,
  device_model text not null,
  issue_type text not null,
  estimated_price_bdt integer,
  is_quote_after_diagnosis boolean not null default false,
  turnaround_time text not null default 'Confirmed after inspection',
  warranty_days integer,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint repair_services_price_nonnegative check (estimated_price_bdt is null or estimated_price_bdt >= 0),
  constraint repair_services_warranty_nonnegative check (warranty_days is null or warranty_days >= 0)
);

alter table public.repair_services add column if not exists device_brand text not null default '';
alter table public.repair_services add column if not exists device_model text not null default '';
alter table public.repair_services add column if not exists issue_type text not null default 'Other';
alter table public.repair_services add column if not exists estimated_price_bdt integer;
alter table public.repair_services add column if not exists is_quote_after_diagnosis boolean not null default false;
alter table public.repair_services add column if not exists turnaround_time text not null default 'Confirmed after inspection';
alter table public.repair_services add column if not exists warranty_days integer;
alter table public.repair_services add column if not exists active boolean not null default true;
alter table public.repair_services add column if not exists created_at timestamptz not null default now();
alter table public.repair_services add column if not exists updated_at timestamptz not null default now();

create table if not exists public.repair_bookings (
  id uuid primary key default gen_random_uuid(),
  ticket_number text not null unique,
  customer_name text not null,
  phone text not null,
  device_brand text not null,
  device_model text not null,
  issue_type text not null,
  issue_notes text,
  estimated_price_bdt integer,
  final_quote_bdt integer,
  public_notes text,
  internal_notes text,
  status text not null default 'received',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint repair_bookings_status_check check (status in ('received','diagnosing','repairing','ready','delivered','cancelled')),
  constraint repair_bookings_estimate_nonnegative check (estimated_price_bdt is null or estimated_price_bdt >= 0),
  constraint repair_bookings_quote_nonnegative check (final_quote_bdt is null or final_quote_bdt >= 0)
);

alter table public.repair_bookings add column if not exists ticket_number text;
alter table public.repair_bookings add column if not exists customer_name text not null default '';
alter table public.repair_bookings add column if not exists phone text not null default '';
alter table public.repair_bookings add column if not exists device_brand text not null default '';
alter table public.repair_bookings add column if not exists device_model text not null default '';
alter table public.repair_bookings add column if not exists issue_type text not null default 'Other';
alter table public.repair_bookings add column if not exists issue_notes text;
alter table public.repair_bookings add column if not exists estimated_price_bdt integer;
alter table public.repair_bookings add column if not exists final_quote_bdt integer;
alter table public.repair_bookings add column if not exists public_notes text;
alter table public.repair_bookings add column if not exists internal_notes text;
alter table public.repair_bookings add column if not exists status text not null default 'received';
alter table public.repair_bookings add column if not exists created_at timestamptz not null default now();
alter table public.repair_bookings add column if not exists updated_at timestamptz not null default now();

create index if not exists idx_repair_services_brand_model on public.repair_services(device_brand, device_model);
create unique index if not exists idx_repair_services_unique_choice on public.repair_services(device_brand, device_model, issue_type);
create unique index if not exists idx_repair_bookings_ticket_number on public.repair_bookings(ticket_number) where ticket_number is not null;
create index if not exists idx_repair_bookings_status on public.repair_bookings(status);

alter table public.repair_services enable row level security;
alter table public.repair_bookings enable row level security;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='repair_services' and policyname='Public can read active repair_services') then
    create policy "Public can read active repair_services" on public.repair_services for select to anon, authenticated using (active = true or public.is_staff_or_admin());
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='repair_services' and policyname='Staff/Admin can manage repair_services') then
    create policy "Staff/Admin can manage repair_services" on public.repair_services for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='repair_bookings' and policyname='Public can create repair booking') then
    create policy "Public can create repair booking" on public.repair_bookings for insert to anon, authenticated with check (status='received' and final_quote_bdt is null and internal_notes is null);
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='repair_bookings' and policyname='Staff/Admin can read and manage repair_bookings') then
    create policy "Staff/Admin can read and manage repair_bookings" on public.repair_bookings for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());
  end if;
end $$;

grant usage on schema public to anon, authenticated, service_role;
grant select on public.repair_services to anon, authenticated;
grant insert on public.repair_bookings to anon, authenticated;
grant all privileges on public.repair_services, public.repair_bookings to service_role;
