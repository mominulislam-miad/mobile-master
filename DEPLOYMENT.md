# Deployment Guide (Draft)

## Accounts
- GitHub repository
- Vercel project
- Supabase project
- Domain registrar (optional at first)
- Payment gateway merchant account (when online payment is enabled)
- Email/SMS provider (optional)
- Courier account (optional)

## Basic deployment
1. Create GitHub repository.
2. Commit code; never commit `.env.local`, credentials, private customer data, or `node_modules`.
3. Connect repository to Vercel.
4. Configure environment variables in Vercel.
5. Create Supabase project and run reviewed migrations.
6. Configure Auth redirect URLs and Storage policies.
7. Deploy preview; test core flows.
8. Connect custom domain and HTTPS.
9. Configure analytics/search tools as desired.
10. Test production checkout and admin access.

## Environment checklist
- [ ] Database URL/keys
- [ ] Auth URL and redirect allowlist
- [ ] Storage bucket and policies
- [ ] Payment credentials (only if gateway enabled)
- [ ] Notification credentials (only if enabled)
- [ ] Domain DNS
- [ ] Production environment separated from test

## Important
Platform free-tier availability, quotas and production suitability can change. Review current provider limits and backup options before launch.
