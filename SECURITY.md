# Security & Privacy Requirements

## Authentication and authorization
- Admin area requires authentication.
- Verify admin/staff role server-side for every privileged operation.
- Do not rely only on hiding buttons or client route guards.
- Use least-privilege permissions.

## Database
- Enable RLS for tables exposed through Supabase APIs.
- Write and test explicit policies.
- Deny access by default when no policy exists.
- Restrict admin-only fields and private records.

## Secrets
- Store secrets in deployment environment settings.
- Keep `.env.local` out of Git.
- `.env.example` contains variable names only, never credentials.
- Service role keys must never be exposed to browser code.

## Orders/payments
- Calculate totals on server.
- Validate stock and variant selection.
- Verify payment provider webhooks.
- Prevent duplicate webhook/order processing (idempotency).
- Log important order/payment state changes.

## Privacy
- Collect only necessary customer details.
- Keep phone/address/order data private.
- Do not expose IMEI/serial or supplier/cost fields on public pages.
- Define retention, deletion, and customer request process.

## Abuse prevention
- Rate limit sensitive/public endpoints.
- Validate and sanitize inputs.
- Protect against spam and automated abuse.
- Use secure cookies/session defaults and HTTPS.

## Launch checklist
- Admin credentials secured
- RLS policies tested
- Secrets not committed
- Checkout price/stock server-validated
- Payment webhook verified (if enabled)
- Backups/restore plan
- Privacy/terms/policies published
