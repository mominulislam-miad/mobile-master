# Design System

## Direction
Clean, high-contrast, trustworthy storefront and service hub for a **Mobile Repair & Mobile Accessories Store** in Bangladesh. Minimal, product- and service-first presentation with crisp structure and honest hierarchy. Do not copy proprietary brand assets or layouts.

## Visual principles
- **Light-first clarity**: Use `#F5F5F7` page background with `#FFFFFF` content surfaces and `#1D1D1F` primary text for effortless readability.
- **Single intentional dark section (optional)**: At most one dark section (`#101114` background, `#1C1C1E` surface) may be used for the Repair Lab / Service Trust showcase.
- **Crisp structure over effects**: Rely on 1px borders (`#D2D2D7`), generous whitespace, and clear typographic hierarchy.
- **Strictly forbidden (no AI-cliché styling)**:
  - No neon or rainbow gradients
  - No heavy glassmorphism / frosted-blur overlays
  - No excessive or colored drop shadows
  - No decorative, looping, or attention-seeking animations
- **Motion**: Use subtle transitions only to clarify state changes (hover, focus, drawer open/close), and respect `prefers-reduced-motion`.

## Color tokens
### Core palette
- **Background**: `#F5F5F7`
- **Surface**: `#FFFFFF`
- **Subtle surface / muted**: `#F9F9FB` (or `#F5F5F7` inside `#FFFFFF` cards)
- **Primary text**: `#1D1D1F`
- **Secondary text**: `#6E6E73`
- **Border (1px crisp)**: `#D2D2D7`
- **Accent**: `#0071E3` (use sparingly for primary CTAs, active links, and focus rings)
- **Accent hover**: `#0062C4`

### Semantic colors
- **Success**: `#248A45` (subtle tint `#EDF7F0`, border `#B8DEC3`)
- **Warning**: `#B56A00` (subtle tint `#FDF5E8`, border `#E8CFA3`)
- **Danger**: `#D70015` (subtle tint `#FDECEC`, border `#F0B9BE`)
- **Info / Active**: `#0071E3` (subtle tint `#EEF5FD`, border `#B8D6F7`)
- **Neutral**: `#6E6E73` (subtle tint `#F2F2F4`, border `#D2D2D7`)

### Optional Repair Lab / Trust dark section
- **Dark background**: `#101114`
- **Dark surface**: `#1C1C1E`
- **Dark primary text**: `#F5F5F7`
- **Dark secondary text**: `#A1A1A6`
- **Dark border**: `#2C2C2E`

## Status badge tokens (Repair Tracking & Order Status)
Badges must be flat, compact, 1px-bordered pills (`4px 10px` padding, `12px` medium text, `9999px` radius) with accessible contrast—never glowing or animated.

### Repair Tracking statuses
| Status | Semantic Token | Text | Background | Border |
| :--- | :--- | :--- | :--- | :--- |
| `Received` | Neutral | `#1D1D1F` | `#F2F2F4` | `#D2D2D7` |
| `Diagnosing` | Info | `#005BB5` | `#EEF5FD` | `#B8D6F7` |
| `Waiting for Parts` | Warning | `#945600` | `#FDF5E8` | `#E8CFA3` |
| `In Repair` / `Repairing` | Info | `#005BB5` | `#EEF5FD` | `#B8D6F7` |
| `Ready for Pickup` / `Delivery` | Success | `#1D6F37` | `#EDF7F0` | `#B8DEC3` |
| `Completed` | Success | `#1D6F37` | `#EDF7F0` | `#B8DEC3` |
| `Cancelled` | Danger | `#B30012` | `#FDECEC` | `#F0B9BE` |

### Order Statuses (Accessories)
| Status | Semantic Token | Text | Background | Border |
| :--- | :--- | :--- | :--- | :--- |
| `Pending` | Neutral | `#1D1D1F` | `#F2F2F4` | `#D2D2D7` |
| `Confirmed` | Info | `#005BB5` | `#EEF5FD` | `#B8D6F7` |
| `Processing` | Info | `#005BB5` | `#EEF5FD` | `#B8D6F7` |
| `Shipped` | Warning | `#945600` | `#FDF5E8` | `#E8CFA3` |
| `Delivered` | Success | `#1D6F37` | `#EDF7F0` | `#B8DEC3` |
| `Cancelled` / `Returned` | Danger | `#B30012` | `#FDECEC` | `#F0B9BE` |

## Typography
- **Font stack**: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Scale**:
  - Hero / Page Title: `32px–44px` (mobile to desktop), semibold (`600`), tight tracking (`-0.02em`)
  - Section Heading: `24px–30px`, semibold (`600`)
  - Card / Item Title: `16px–18px`, medium/semibold (`500–600`)
  - Body: `15px–16px`, regular (`400`), line-height `1.55`
  - Caption / Meta / Compatibility Tag: `12px–13px`, medium (`500`)
- **Numbers & Currency**: Use `tabular-nums` for `৳` prices, repair estimates, totals, and ticket IDs.

## Spacing & layout
- **4px base scale**: `4, 8, 12, 16, 24, 32, 48, 64, 80, 96`.
- **Container**: Max width `1200px–1280px` centered with `16px` mobile / `24px` tablet / `32px` desktop horizontal padding.
- **Section rhythm**: `48px–80px` vertical spacing between major sections.

## Radius & borders
- **Small controls (buttons, inputs, selects)**: `8px–10px`
- **Cards (accessory cards, repair estimator panel, status cards)**: `14px–16px` with `1px solid #D2D2D7`
- **Large feature panels**: `20px–24px`
- **Shadows**: Avoid shadows on cards by default; use `1px solid #D2D2D7` borders. Subtle elevation (`0 2px 8px rgba(0, 0, 0, 0.06)`) is allowed only for floating dialogs/drawers.

## Core components
- Header / navigation + mobile drawer
- Button (primary `#0071E3`, secondary `1px solid #D2D2D7`, text link)
- Repair Estimator & Booking panel (brand/model/issue selector + price/turnaround readout)
- Status Timeline & Status Badge (Repair & Order)
- Accessory Product Card (clean image, title, compatibility tag, `৳` price, stock state)
- Product Gallery & Variant Selector
- Filter / Sort controls (Category + Brand/Compatibility pills)
- Cart Drawer / Cart Item
- Guest Checkout Form (COD)
- Footer

## Imagery
- Consistent aspect ratio (`1:1` or `4:3`) across accessory cards with clean neutral backgrounds (`#F5F5F7` or `#FFFFFF`).
- Authentic, clear photography; provide descriptive `alt` text on every image.

## Interaction & accessibility
- Visible `2px` `#0071E3` focus ring on all interactive controls.
- Clear hover, active, disabled, loading, error, and success states.
- Full keyboard navigation and `prefers-reduced-motion` support.
- Mobile-first testing at `360px`, `390px`, `768px`, `1024px`, and `1440px`.
