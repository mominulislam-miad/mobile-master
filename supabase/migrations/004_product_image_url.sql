-- Product image URLs are kept explicitly while storage_path remains available
-- for existing Storage-backed images. Safe for existing product_images tables.
alter table public.product_images
  add column if not exists image_url text;

update public.product_images
set image_url = storage_path
where image_url is null and storage_path ~* '^https://';

grant select on public.product_images to anon, authenticated;
grant all privileges on public.product_images to service_role;
