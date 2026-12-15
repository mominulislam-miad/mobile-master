-- Allow trusted server code using SUPABASE_SERVICE_ROLE_KEY to perform
-- privileged catalog, order, and repair operations. RLS remains enabled;
-- service_role is the only role receiving these grants.
grant usage on schema public to service_role;
grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;

-- The public catalog and repair estimator remain protected by their existing
-- row-level policies; these grants provide only the table privileges needed
-- for those policies to take effect.
grant select on public.categories, public.products, public.product_variants,
  public.product_images, public.repair_services to anon, authenticated;
grant insert on public.repair_bookings to anon, authenticated;

alter default privileges in schema public
  grant all privileges on tables to service_role;
alter default privileges in schema public
  grant all privileges on sequences to service_role;
