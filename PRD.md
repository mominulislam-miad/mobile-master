# Product Requirements Document (PRD)

## Product
Mobile Repair & Mobile Accessories Store for the Bangladesh market (Currency: BDT ৳, Guest Checkout + COD initially).

## Problem
Smartphone users in Bangladesh often face unclear repair pricing, unpredictable turnaround times, and difficulty tracking device repair progress. At the same time, shoppers buying mobile accessories struggle to confirm device compatibility, genuine quality, and straightforward Cash on Delivery (COD) ordering. Customers need one trustworthy, mobile-first platform for both transparent phone repair services and compatible mobile accessories.

## Objectives
- Provide a clear, guided repair estimation and booking flow with live repair status tracking.
- Make accessory discovery simple with category and device compatibility filtering.
- Keep checkout friction low via Guest Checkout and Cash on Delivery (COD).
- Give store staff and technicians a reliable workspace to manage repair tickets, accessory stock, and orders.

## User roles
- Guest customer (books repairs, tracks repair/order status, places accessory orders)
- Registered customer (optional post-MVP)
- Admin
- Staff / Technician (permissions may be limited to repair tickets and orders)

## Requirements

### Pillar 1: Mobile Repair Services
#### Repair Estimator & Booking
- Guided selection of device brand and model (e.g., Apple, Samsung, Xiaomi, Vivo, Oppo, Realme, OnePlus).
- Issue selection covering common repair categories:
  - Display / Screen Replacement
  - Battery Replacement
  - Charging Port / Sub-board
  - Motherboard / IC Repair
  - Water / Liquid Damage
  - Other / Diagnostic Inspection
- Display estimated price range or starting price in BDT (৳), estimated turnaround time, and repair warranty note (or "Diagnosis required" for complex faults like Motherboard/IC or Water Damage).
- Guest repair booking form collecting customer name, Bangladesh phone number, preferred service mode (Walk-in / Drop-off / Pickup if available), and optional issue description.
- Server-side validation of booking fields and generation of a unique Repair Ticket ID.
- Show booking confirmation with Ticket ID, summary, and shop contact/drop-off instructions.

#### Repair Status Tracking
- Status timeline: `Received`, `Diagnosing`, `Waiting for Parts`, `In Repair`, `Ready for Pickup/Delivery`, `Completed`, `Cancelled`.
- Customer can check repair status using Repair Ticket ID plus phone number verification.
- Show current status, last updated timestamp, confirmed quote (if updated after diagnosis), and public technician notes.

---

### Pillar 2: Mobile Accessories E-commerce
#### Catalog
- Core accessory categories: Cases, Chargers, Cables, Power Banks, Audio, Screen Protectors.
- Device compatibility tags (e.g., `iPhone 15 Pro`, `USB-C`, `MagSafe`, `Samsung Galaxy S24`, `Universal`) for filtering and clear product matching.
- Product listing with search, category filter, compatibility filter, and sort.
- Product detail pages with images, price (BDT ৳), variants (color/length/wattage/fit), specifications, compatibility tags, warranty info, and stock state.
- Only real available stock can be purchasable.

#### Cart
- Add/remove items, update quantities, preserve cart between visits when feasible.
- Show item price, line total, subtotal, discount, delivery fee, and final total in BDT (৳).
- Validate stock and pricing on the server.

#### Guest Checkout (COD)
- Guest checkout is the default for the initial release.
- Collect full name, Bangladesh phone number, delivery zone/city, delivery address, optional email, and order notes.
- Payment method: Cash on Delivery (COD) initially.
- Show order summary and delivery/return policies before submission.
- Create order only after server-side validation of stock, prices, delivery fee, and totals.
- Generate unique Order Reference and display confirmation page.

#### Order Tracking
- Status timeline: `Pending`, `Confirmed`, `Processing`, `Shipped`, `Delivered`, `Cancelled`; optional `Returned/Refunded`.
- Admin can update status and add courier/tracking information.
- Customer can check order status using Order Reference plus phone number verification.

---

### Admin & Staff Workspace
- Secure authentication and role-based authorization.
- **Repair management**: View/search/filter repair tickets, update repair status, set confirmed quote (BDT ৳), and add customer-visible or internal technician notes.
- **Accessories management**: Manage products, variants, compatibility tags, images, prices, stock, and basic banners/settings.
- **Order management**: Search/filter orders, view details, update status, and attach courier tracking details.
- Dashboard summary is optional for MVP.

### Content & Trust Pages
- About, Contact/Locations, Repair Warranty Policy, Accessory Return/Refund Policy, Delivery Policy, FAQ, Privacy, and Terms pages.
- Store identity and contact details use MOBILE MASTER information. Exact hours, warranty periods, repair pricing, delivery charges, and physical inventory must be confirmed by the owner before launch.

## Acceptance criteria
- Repair booking validates required device, issue, and phone fields and generates a trackable Repair Ticket ID.
- Repair status lookup requires matching Ticket ID and phone verification so unrelated customer data is not exposed.
- Invalid phone/address or unavailable stock prevents accessory order submission with a clear error.
- Accessory order totals and delivery fees are recalculated and validated on the server.
- Admin-only actions (ticket updates, product CRUD, order status changes) cannot be performed by unauthenticated or unauthorized users.
- Product compatibility, pricing (BDT ৳), and store policies are accessible before booking or purchase.
- Buttons, forms, loading states, errors, and success states are responsive and usable on mobile.
