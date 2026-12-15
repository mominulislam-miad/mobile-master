# API / Server Actions Contract (Draft)

Use server actions or route handlers based on project conventions. This is a behavior contract, not a required endpoint naming scheme.

## Public
- `GET catalog`: published products, active variants, safe fields only.
- `GET product by slug`: product details and safe stock availability.
- `POST create order`: validates contact/address, variant IDs, quantities, server prices, stock, coupon and delivery.
- `GET order status`: secure lookup using order number and appropriate verification.

## Admin (authenticated + authorized)
- `GET list products`
- `POST create product`
- `PATCH update product`
- `DELETE/archive product` (prefer archive over hard delete if referenced)
- `POST stock adjustment`
- `GET list orders`
- `GET order detail`
- `PATCH order status`
- `POST shipment/tracking update`
- `POST coupon create/update`
- `POST content/settings update`

## Validation
- Zod or equivalent schema validation at server boundary.
- Reject invalid quantities, unknown variants, inactive products, unavailable stock.
- Recalculate prices and totals on server.
- Validate discount and delivery fee server-side.
- Use rate limiting for public order/search endpoints where appropriate.
- Return stable error codes and user-friendly messages.

## Payment
- Create payment intent/session server-side if gateway is configured.
- Verify callback/webhook signatures.
- Reconcile amount, currency, order reference and provider status.
- Never mark paid from a client redirect alone.
