# Architecture

## Overview
Browser → Next.js UI → server actions/API routes → Supabase (Postgres/Auth/Storage).
Privileged workflows (checkout, inventory, payment verification, admin mutations) execute server-side.

## Layers
- UI: pages, layouts, reusable components, loading/error/empty states.
- Domain: cart calculations, order workflow, stock rules, coupon rules.
- Server: validation, authorization, server-side data access, external integrations.
- Data: PostgreSQL schema, migrations, RLS, storage policies.

## Suggested route structure
- `/` Home
- `/shop` Catalog
- `/products/[slug]` Product detail
- `/cart` Cart
- `/checkout` Checkout
- `/order/success` Confirmation
- `/track-order` Tracking lookup
- `/account` Account (optional MVP)
- `/admin` Dashboard
- `/admin/products`
- `/admin/orders`
- `/admin/inventory`
- `/admin/settings`
- `/about`, `/contact`, `/faq`, `/policies/*

## Data flow
1. Catalog request retrieves published products and active variants.
2. Cart may store selections client-side for convenience, but server validates on checkout.
3. Checkout sends selected variant IDs and quantities, not trusted prices.
4. Server loads current price/stock, validates customer data, calculates totals, creates order and reserves/deducts inventory according to a defined transaction strategy.
5. Payment status is verified server-to-server/webhook; never trust a success redirect alone.
6. Admin actions require verified role and audit logging for sensitive changes.

## Inventory strategy
- New products may use variant stock counts.
- Used devices may need individual unit records with condition, battery health, serial/IMEI stored privately, and sale status.
- Decide whether stock is reserved at order creation or confirmation; document expiry/release behavior.

## External services
- Payment gateway: TBD (merchant account and credentials required).
- Courier: TBD; start with manual dispatch/tracking if no integration.
- Notifications: email/SMS provider TBD.

## Error handling
- Validate input and return understandable errors.
- Avoid leaking internal stack traces or sensitive records.
- Log server errors with request/order IDs, not secrets.
