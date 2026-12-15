# Architecture & Product Decisions Log

Record date, decision, context, options considered, and consequences.

## Decision template
- Date:
- Decision:
- Context:
- Alternatives:
- Consequences:
- Status: proposed / accepted / superseded

## Initial proposed decisions
### D-001: Custom storefront stack
- Status: proposed
- Decision: Next.js App Router + TypeScript + Tailwind.
- Reason: modern React framework with routing and server-side capabilities; supports a custom premium storefront.

### D-002: Backend platform
- Status: proposed
- Decision: Supabase PostgreSQL/Auth/Storage.
- Reason: managed database/auth/storage can reduce initial setup burden.
- Note: access policies, backups, and production limits still require review.

### D-003: Deployment
- Status: proposed
- Decision: GitHub + Vercel.
- Reason: convenient deployment workflow for a Next.js app.

### D-004: MVP checkout
- Status: proposed
- Decision: guest checkout + COD initially; add verified online payment after merchant setup.
- Reason: reduce launch complexity.
