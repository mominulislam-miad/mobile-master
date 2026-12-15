# MOBILE MASTER — Mobile Repair, Phone Unlock & Accessories

MOBILE MASTER is a Khulna-based mobile service and accessories storefront owned by **MD Shohidul Islam Emon**.

- **Tagline:** Your phone, we care
- **Address:** Goalkhali Bus Stand, Khalishpur, Khulna, Bangladesh
- **Phone / WhatsApp:** +880 1914 401965
- **Email:** mobilemasters407@gmail.com
- **Brand palette:** Red `#D9231B`, charcoal `#1D1D1F`, page `#F5F5F7`, white `#FFFFFF`

## Local development

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Set the Supabase and admin environment variables in `.env.local`. Do not commit `.env.local` or share service-role credentials.

## Supabase setup

1. Apply `supabase/migrations/001_initial_schema.sql` and any later migrations to the Supabase project.
2. Review the indicative prices and quantities in `supabase/seed_mobile_master.sql` against the shop's real price list and stock.
3. Run `supabase/seed_mobile_master.sql` in the Supabase SQL editor.

The seed is re-runnable and uses `ON CONFLICT DO NOTHING`. Starter prices, quantities, and turnaround times are estimates and should be verified before launch.

## Owner confirmations before production

- Production domain and opening hours
- Final repair/unlock prices and exact supported models
- Repair and accessory warranty / replacement terms
- Physical accessory photos, inventory, and exact compatibility
- Delivery zones, courier charges, and delivery time estimates

## Project references

- `BRAND_CONTENT.md` — store identity, service copy, and starter catalogue
- `DESIGN_SYSTEM.md` — visual tokens and UI rules
- `PROJECT_SPEC.md` — product requirements
- `DB_SCHEMA.md` — database overview
- `supabase/migrations/` — database migrations
- `supabase/seed_mobile_master.sql` — MOBILE MASTER starter data
