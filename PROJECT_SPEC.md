# Project Specification

## 1. Product overview
Build a polished, trustworthy, mobile-first **Mobile Repair & Mobile Accessories Store** for Bangladesh. The platform has two core pillars:

1. **Mobile Repair Services**: Customers can select their smartphone brand and model, choose the issue (Display, Battery, Charging Port, Motherboard/IC, Water Damage, etc.), see estimated pricing and turnaround time, submit a repair booking, and track repair progress using a ticket reference.
2. **Mobile Accessories E-commerce**: Customers can browse and purchase accessories (cases, chargers, cables, power banks, audio, screen protectors) filtered by category and device compatibility tags, with guest checkout and Cash on Delivery (COD).

Store staff and technicians manage repair tickets, status updates, accessory products, stock, orders, and customer support through a protected admin area.

## 2. Business assumptions (customize)
- Market: Bangladesh
- Currency: BDT (৳)
- Core pillars:
  - **Mobile Repair Services**: Multi-brand smartphone repairs (e.g., Apple iPhone, Samsung, Xiaomi, Vivo, Oppo, Realme, OnePlus, etc. — exact supported list `[TO_BE_FILLED]`).
  - **Mobile Accessories**: Cases, Chargers, Cables, Power Banks, Audio, Screen Protectors with device compatibility tags.
- Repair pricing & turnaround: Shown as realistic estimates; complex issues (e.g., Motherboard/IC, Water Damage) note that final pricing is confirmed after physical diagnosis.
- Delivery & service logistics: Bangladesh-wide courier delivery for accessories; walk-in / drop-off (and optional pickup/courier repair if offered) for repairs — exact zones and fees `[TO_BE_FILLED]`.
- Initial payment options: Cash on Delivery (COD) for accessory orders and Pay at Shop / COD for repairs. Online payment gateways (bKash/Nagad/SSLCommerz) may be added after merchant setup and verification.
- Checkout & booking model: Guest Checkout + Guest Repair Booking for MVP (no account required).
- Store name, logo, domain, phone, WhatsApp, physical address, exact repair prices, warranty days, policies, and inventory are `[TO_BE_FILLED]` placeholders until confirmed by the store owner.

## 3. Target users
- **Repair customers**: Smartphone users in Bangladesh looking for transparent repair estimates, reliable turnaround times, and live repair status tracking.
- **Accessory shoppers**: Customers buying compatible, tested mobile accessories on mobile or desktop with straightforward COD checkout.
- **Staff / technicians / admins**: Store team managing repair tickets, diagnostic notes, repair statuses, accessory listings, stock, orders, and customer inquiries.

## 4. Main customer journeys

### Journey A: Mobile Repair Services
1. Visit homepage or Repair Services page.
2. Select device brand and model.
3. Select repair issue(s) (e.g., Display, Battery, Charging Port, Motherboard/IC, Water Damage).
4. Review estimated price (BDT ৳), estimated turnaround time, and repair warranty note.
5. Submit repair request/booking (name, phone number, drop-off/service preference, optional issue notes).
6. Receive a unique Repair Ticket ID.
7. Track repair status online (Ticket ID + phone verification) or contact the shop via phone/WhatsApp.

### Journey B: Mobile Accessories E-commerce
1. Visit homepage or Accessories catalog.
2. Browse, search, and filter by category (Cases, Chargers, Cables, Power Banks, Audio, Screen Protectors) and device compatibility tags.
3. Open product detail page to verify compatibility, specs, warranty, and stock availability.
4. Select variant (color, wattage, length, or model fit where applicable) and add to cart.
5. Proceed to Guest Checkout and enter contact and delivery details.
6. Review order summary (subtotal, delivery fee, final total in BDT ৳) and submit COD order.
7. Receive Order ID and confirmation.
8. Track order status or contact support.

## 5. MVP scope
### Must have
- Responsive homepage and navigation clearly presenting both Repair Services and Accessories
- Repair estimator & booking flow (brand/model selection, issue selection, estimated price/turnaround, booking submission)
- Repair status tracking page (Ticket ID + phone verification)
- Accessories catalog, product details, search, category filters, device compatibility tags, and sorting
- Cart with quantity and selected variants
- Guest Checkout with Cash on Delivery (COD) and server-side order creation
- Order confirmation and order status tracking page
- Admin login and role protection
- Admin repair ticket management (list, filter, update status/final quote/technician notes)
- Admin accessory product CRUD and stock management
- Admin order list/detail/status updates
- Contact/support page and basic policies (Repair Warranty, Return/Refund, Delivery, Privacy, Terms)
- Server-side validation for stock, prices, totals, repair bookings, and order data
- Basic SEO metadata and accessible controls

### Should have
- Coupon / promo codes for accessories
- Low-stock alerts
- Courier tracking link or manual tracking entry for shipped orders
- SMS or WhatsApp/email notifications (after provider setup)
- Customer account and order/repair history (post-MVP or optional)
- Moderated customer reviews

### Could have / later
- Online payment gateway integration (bKash, Nagad, SSLCommerz)
- Doorstep repair pickup/drop-off scheduling by Dhaka/city zones
- Trade-in or device buyback requests
- Loyalty points / referrals
- Analytics dashboards

## 6. Non-goals for first release
- Multi-vendor marketplace with external sellers
- Automated instant pricing for complex board-level faults without technician diagnosis
- Complex ERP/accounting integration
- Automated courier/payment integrations before merchant credentials and requirements are confirmed
- Native mobile app

## 7. Success criteria
- Customer can look up a repair estimate, book a repair, and track ticket status without assistance.
- Customer can find compatible accessories, add to cart, and complete a valid COD guest order without assistance.
- Admin/staff can manage repair tickets, accessory products, stock, and orders from a protected workspace.
- Order totals and stock changes are calculated securely on the server.
- Main pages work cleanly on mobile and desktop.
- No private credentials or real customer data are exposed.
- Core flows are tested before launch.

## 8. Open customization items (`[TO_BE_FILLED]`)
- Store name, branding, logo, and physical shop address
- Contact phone, WhatsApp number, email, and support hours
- Supported device brands/models and exact repair price/turnaround matrix
- Repair warranty duration (days) and exclusions (e.g., liquid/physical damage)
- Accessory catalog, device compatibility tags, and brand/authenticity notes
- Delivery zones, fees, and estimated delivery timeframes
- Payment providers and merchant accounts (for post-COD phase)
