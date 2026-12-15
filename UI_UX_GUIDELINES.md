# UI/UX Guidelines

## Navigation
- **Desktop**: Store logo, `Repair Services`, `Accessories`, `Track Repair`, `Track Order`, `Contact`, search trigger, and Cart button with item count.
- **Mobile**: Compact header with logo, search/cart icons, and accessible menu drawer. Avoid cramped multi-row headers.
- Keep the two primary customer paths (`Book Repair` and `Shop Accessories`) immediately reachable from the top navigation and homepage.

## Homepage flow
1. **Announcement bar (optional, truthful)**: Short operational note (e.g., Cash on Delivery across Bangladesh / opening hours confirmed by the shop).
2. **Header**: Clean `1px solid #D2D2D7` bottom border on `#FFFFFF` surface.
3. **Hero section**: Split or clean dual-focus layout presenting **Mobile Repair Services** and **Mobile Accessories** side by side with clear, direct CTAs (`Book a Repair` primary, `Shop Accessories` secondary) and zero marketing fluff.
4. **Quick Repair Estimator / Booking entry**: Interactive card (`#FFFFFF`, `1px solid #D2D2D7`) allowing users to pick Brand → Model → Issue (Display, Battery, Charging Port, Motherboard/IC, Water Damage) and immediately see estimated `৳` price, turnaround time, and a `Continue to Booking` CTA.
5. **Brand & Compatibility Filter + Featured Accessories**:
   - Quick horizontal filter pills for categories (Cases, Chargers, Cables, Power Banks, Audio, Screen Protectors) and device compatibility (e.g., `iPhone`, `Samsung`, `USB-C`, `MagSafe`, `Universal`).
   - 4-column desktop / 2-column mobile grid of Featured Accessories.
6. **Real Store Trust Bar (Repair Lab & Shop Trust)**:
   - May use the single intentional dark section (`#101114` background) or a clean bordered `#FFFFFF` strip.
   - Highlights factual trust points only: service warranty terms confirmed per repair, tested/genuine parts policy, upfront diagnosis before board-level work, and physical shop address and confirmed opening hours.
7. **Track Repair / Order Shortcut & FAQ**: Quick entry to check Repair Ticket ID or Order Reference, plus concise answers on COD, turnaround time, and warranty.
8. **Footer**: Shop name, physical address, phone/WhatsApp (+880 1914 401965), support hours, and links to Repair Warranty, Return/Refund, Delivery, Privacy, and Terms pages.

## Accessory product cards
Keep cards clean, scannable, and free of cluttered promotional badges (no "HOT", "BESTSELLER", or floating discount stickers):
- **Image**: `1:1` or `4:3` ratio on `#F5F5F7` or `#FFFFFF` with `1px` subtle frame.
- **Title**: Concise 1–2 line product name (`#1D1D1F`).
- **Device compatibility**: Single clean text line or subtle muted tag (e.g., `Fits: iPhone 15 Pro` or `USB-C / Universal`).
- **Price**: Exact price in `৳` using `tabular-nums` (e.g., `৳ 1,250`).
- **Stock state**: Clear, quiet inline text (`In Stock` in `#248A45` or `Out of Stock` in `#6E6E73`).
- **Action**: Direct `Add to Cart` or `View Options` button (disabled clearly when out of stock).

## Repair Services & Repair Tracking UX
- **Estimator & Booking page**:
  - Step-by-step or two-column layout: left side for Device Brand, Model, and Issue selection; right side for live Estimate Summary (price in `৳` or "Quote after diagnosis", turnaround time, warranty note).
  - Guest booking form: Full Name, Bangladesh Phone Number, Service Mode (Walk-in / Drop-off / Pickup if offered), and optional issue notes.
  - Confirmation screen displays the generated **Repair Ticket ID**, summary, and shop drop-off instructions.
- **Repair Tracking page**:
  - Simple lookup form: `Repair Ticket ID` + `Phone Number`.
  - Displays a clear horizontal/vertical **Status Timeline** (`Received` → `Diagnosing` → `Waiting for Parts` → `In Repair` → `Ready for Pickup` → `Completed`) using the flat `DESIGN_SYSTEM.md` status badge tokens, updated timestamp, confirmed quote (`৳`), and technician notes.

## Accessories Shop & Product Detail UX
- **Shop page**:
  - Search input + Category filter + Device Compatibility filter + Price/Availability filter + Sort (`Recommended`, `Price: Low to High`, `Price: High to Low`, `Newest`).
  - Clear `Reset filters` action and accurate result count.
- **Product detail page**:
  - Clean image gallery, title, compatibility tags, exact `৳` price, variant selector (color, wattage, cable length, or model fit), and real stock state.
  - Specifications list, warranty/replacement summary, and COD delivery note.
  - `Add to Cart` button (sticky bottom bar on mobile is allowed if it does not obscure content).

## Guest Checkout (COD) & Order Tracking UX
- **Checkout**:
  - Single-page or compact 2-step guest checkout (no login required).
  - Fields: Full Name, Bangladesh Phone Number, Delivery Zone/City, Full Delivery Address, optional Email and Order Notes.
  - Payment method clearly set to **Cash on Delivery (COD)** for MVP.
  - Live Order Summary showing items, subtotal, delivery fee, and final total in `৳` before submission.
  - Inline validation errors, loading state on submit, and clear Order Confirmation with Order Reference.
- **Order Tracking page**:
  - Lookup by `Order Reference` + `Phone Number`.
  - Shows status badge (`Pending`, `Confirmed`, `Processing`, `Shipped`, `Delivered`, `Cancelled`), courier/tracking info if shipped, and order summary.

## States to design
- Loading skeletons (for catalog, estimator, and tracking lookups)
- Empty cart / empty search results (with `Reset filters` CTA)
- Out-of-stock state (button disabled, clear message)
- Inline form validation errors (phone format, required fields)
- API / network failure banner with retry action
- Booking & Order confirmation states

## Accessibility
- Semantic headings (`h1`–`h3` in logical order)
- Explicit `<label>` elements and `aria-describedby` for form errors
- Full keyboard navigation (`Tab`, `Enter`, `Escape` for drawers/modals)
- Visible `2px` `#D9231B` focus outlines
- Minimum `4.5:1` text contrast
- Meaningful `alt` text for all product and service images
- Respect `prefers-reduced-motion`
