/**
 * Centralized store metadata and [TO_BE_FILLED] placeholders.
 * Replace placeholder values with verified store details before production launch.
 */
export const STORE_CONFIG = {
  name: "[TO_BE_FILLED] Mobile Care & Accessories",
  shortName: "[TO_BE_FILLED]",
  tagline: "Mobile Repair & Tested Accessories in Bangladesh",
  currency: "BDT",
  currencySymbol: "৳",
  address: "[TO_BE_FILLED — Shop Address, City]",
  phone: "[TO_BE_FILLED — Contact Phone]",
  whatsapp: "[TO_BE_FILLED — WhatsApp Number]",
  email: "[TO_BE_FILLED — Support Email]",
  hours: "[TO_BE_FILLED — e.g. Sat–Thu, 10:00 AM – 8:00 PM]",
  repairWarrantyDays: "[TO_BE_FILLED]",
  accessoryReturnDays: "[TO_BE_FILLED]",
} as const;

export const NAV_LINKS = [
  { label: "Repair", href: "/repair" },
  { label: "Accessories", href: "/shop" },
  { label: "Track Order / Repair", href: "/track" },
  { label: "Contact", href: "/contact" },
] as const;

export const POLICY_LINKS = [
  { label: "Repair Warranty", href: "/policies/warranty" },
  { label: "Return & Refund", href: "/policies/returns" },
  { label: "Delivery Policy", href: "/policies/delivery" },
  { label: "Privacy Policy", href: "/policies/privacy" },
  { label: "Terms & Conditions", href: "/policies/terms" },
] as const;
