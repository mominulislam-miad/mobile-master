# Technology Stack

## Recommended stack (custom, modern)
- Framework: Next.js (App Router)
- Language: TypeScript
- UI styling: Tailwind CSS
- Database: Supabase PostgreSQL
- Auth: Supabase Auth (or a carefully chosen alternative)
- Storage: Supabase Storage for product media
- Hosting: Vercel
- Source control: GitHub

## Optional libraries (only add when useful)
- shadcn/ui: accessible primitives/components
- Lucide: icons
- Zod: validation schemas
- React Hook Form: forms
- Zustand: client state for cart/UI if needed
- TanStack Table: admin tables
- Recharts: dashboard charts
- Sonner: toast notifications
- Embla Carousel: galleries/carousels

## Constraints
- Prefer free tiers for prototyping; check current limits before launch.
- Avoid adding libraries for trivial needs.
- Keep dependencies compatible with current Next.js versions.
- Pin/lock dependency versions using the package manager lockfile.
- Use server-side code for privileged operations.
- Never place service-role or secret keys in public environment variables.

## Environment variables
Document names in `.env.example` without values, for example:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server only; never expose)
- payment provider secrets (server only; only when configured)

## Deployment
GitHub repository → Vercel project → environment variables → build/deploy.
Database and storage managed through Supabase. Confirm plan limits, backups and production requirements before launch.
