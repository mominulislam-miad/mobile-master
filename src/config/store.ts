/** Central source of truth for MOBILE MASTER store identity and navigation. */
export const STORE_CONFIG = {
  name: "MOBILE MASTER",
  shortName: "MOBILE MASTER",
  owner: "MD Shohidul Islam Emon",
  tagline: "Your phone, we care",
  currency: "BDT",
  currencySymbol: "৳",
  address: "Goalkhali Bus Stand, Khalishpur, Khulna, Bangladesh",
  phone: "+880 1914 401965",
  phoneHref: "+8801914401965",
  whatsapp: "+880 1914 401965",
  whatsappHref: "8801914401965",
  whatsappUrl: "https://wa.me/8801914401965",
  email: "mobilemasters407@gmail.com",
  hours: "Please contact the shop to confirm current opening hours.",
} as const;

export const NAV_LINKS = [
  { label: "Mobile Repair", href: "/repair" },
  { label: "Phone Unlock", href: "/repair#phone-unlock" },
  { label: "Accessories", href: "/shop" },
  { label: "Track Repair / Order", href: "/track" },
  { label: "Contact", href: "/contact" },
] as const;

export const POLICY_LINKS = [
  { label: "Repair Warranty", href: "/policies/warranty" },
  { label: "Return & Refund", href: "/policies/returns" },
  { label: "Delivery Policy", href: "/policies/delivery" },
  { label: "Privacy Policy", href: "/policies/privacy" },
  { label: "Terms & Conditions", href: "/policies/terms" },
] as const;
