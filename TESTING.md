# Testing & Quality Checklist

## Storefront
- [ ] Homepage loads at mobile and desktop
- [ ] Navigation and menu work
- [ ] Catalog search, filters and sorting work
- [ ] Product detail displays correct data
- [ ] Variants change selection correctly
- [ ] Out-of-stock cannot be purchased
- [ ] Cart add/remove/quantity works
- [ ] Cart persists as expected

## Checkout
- [ ] Required fields validated
- [ ] Invalid phone/address rejected with clear message
- [ ] Server recalculates total
- [ ] Stock is checked at submission
- [ ] Coupon validation works
- [ ] Duplicate submission handled
- [ ] Order number generated
- [ ] Confirmation page displays correct order

## Admin
- [ ] Unauthenticated access denied
- [ ] Non-admin access denied
- [ ] Product create/edit/archive works
- [ ] Variant and inventory changes correct
- [ ] Order search and status changes work
- [ ] Tracking updates work
- [ ] Sensitive actions logged

## Responsive/accessibility
- [ ] 360/390px mobile
- [ ] Tablet
- [ ] Desktop
- [ ] Keyboard focus
- [ ] Form labels/errors
- [ ] Color contrast
- [ ] Reduced motion
- [ ] Images have alt text

## Release
- [ ] Type check
- [ ] Lint
- [ ] Production build
- [ ] Smoke test production
- [ ] Environment variables verified
- [ ] Backup/rollback plan
