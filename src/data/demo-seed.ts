import type { Category, ProductWithDetails, RepairService } from "@/types/store";

/** Starter preview records for local/demo mode. Confirm live prices and stock with the shop. */
export const DEMO_CATEGORIES: Category[] = [
  { id: "cat-mobile-repair", name: "Mobile Repair", slug: "mobile-repair", description: "Display, battery, charging port, and board-level repair services.", sortOrder: 1, active: true },
  { id: "cat-phone-unlock", name: "Phone Unlock", slug: "phone-unlock", description: "Country, FRP, and carrier/network unlock enquiries.", sortOrder: 2, active: true },
  { id: "cat-chargers-cables", name: "Chargers & Cables", slug: "chargers-cables", description: "Chargers and charging/data cables for compatible devices.", sortOrder: 3, active: true },
  { id: "cat-cases-protectors", name: "Cases & Protectors", slug: "cases-protectors", description: "Protective cases and screen protection for supported models.", sortOrder: 4, active: true },
  { id: "cat-audio-earbuds", name: "Audio & Earbuds", slug: "audio-earbuds", description: "Wired audio and wireless earbuds for compatible devices.", sortOrder: 5, active: true },
];

const starterProducts = [
  { id: "prod-20w-usbc-charger", categoryId: "cat-chargers-cables", categorySlug: "chargers-cables", categoryName: "Chargers & Cables", name: "20W USB-C PD Wall Charger", slug: "20w-usb-c-pd-wall-charger", brand: "Generic", description: "Compact USB-C Power Delivery wall charger. Confirm charging protocol and device compatibility before purchase.", compatibilityTags: ["USB-C phones", "iPhone 15 series", "Samsung Galaxy", "Android"], sku: "MM-CHG-20W-WHT", label: "20W / White", color: "White", price: 850, stock: 12 },
  { id: "prod-usbc-cable", categoryId: "cat-chargers-cables", categorySlug: "chargers-cables", categoryName: "Chargers & Cables", name: "USB-C to USB-C Braided Cable", slug: "usb-c-to-usb-c-braided-cable", brand: "Generic", description: "Braided USB-C charging and data cable. Power delivery depends on the charger and device.", compatibilityTags: ["USB-C phones", "USB-C tablets", "Samsung Galaxy", "Xiaomi"], sku: "MM-CBL-USBC-1M-BLK", label: "1 metre / Black", color: "Black", price: 250, stock: 20 },
  { id: "prod-clear-case", categoryId: "cat-cases-protectors", categorySlug: "cases-protectors", categoryName: "Cases & Protectors", name: "Clear Protective Phone Case", slug: "clear-protective-phone-case", brand: "Generic", description: "Transparent protective case. Select and confirm the exact device model before ordering.", compatibilityTags: ["Model-specific fit", "iPhone", "Samsung Galaxy", "Xiaomi Redmi"], sku: "MM-CASE-IP13-CLR", label: "Clear / iPhone 13", color: "Clear", price: 350, stock: 8 },
  { id: "prod-tempered-glass", categoryId: "cat-cases-protectors", categorySlug: "cases-protectors", categoryName: "Cases & Protectors", name: "Tempered Glass Screen Protector", slug: "tempered-glass-screen-protector", brand: "Generic", description: "Tempered glass screen protector. Confirm the exact model fit before installation or dispatch.", compatibilityTags: ["Model-specific fit", "iPhone", "Samsung Galaxy", "Xiaomi Redmi"], sku: "MM-TG-SAM-A-CLR", label: "Samsung Galaxy A-series", color: "Clear", price: 180, stock: 15 },
  { id: "prod-usbc-earphones", categoryId: "cat-audio-earbuds", categorySlug: "audio-earbuds", categoryName: "Audio & Earbuds", name: "USB-C Wired Earphones", slug: "usb-c-wired-earphones", brand: "Generic", description: "Wired earphones with USB-C connector. Compatibility depends on USB-C audio support on the handset.", compatibilityTags: ["USB-C audio", "Android", "USB-C phones"], sku: "MM-AUD-USBC-BLK", label: "USB-C / Black", color: "Black", price: 450, stock: 10 },
] as const;

export const DEMO_PRODUCTS: ProductWithDetails[] = starterProducts.map((item) => ({
  id: item.id,
  categoryId: item.categoryId,
  categorySlug: item.categorySlug,
  categoryName: item.categoryName,
  name: item.name,
  slug: item.slug,
  brand: item.brand,
  description: item.description,
  compatibilityTags: [...item.compatibilityTags],
  warrantyText: "Confirm applicable warranty terms with MOBILE MASTER before purchase.",
  published: true,
  featured: true,
  variants: [{
    id: `var-${item.sku.toLowerCase()}`,
    productId: item.id,
    label: item.label,
    color: item.color,
    compatibilityTags: [...item.compatibilityTags],
    sku: item.sku,
    priceBdt: item.price,
    compareAtPriceBdt: null,
    stockQuantity: item.stock,
    active: true,
  }],
  images: [],
}));

export const DEMO_REPAIR_SERVICES: RepairService[] = [
  { id: "rep-iphone13-display", deviceBrand: "Apple", deviceModel: "iPhone 13", issueType: "Display", estimatedPriceBdt: 8500, isQuoteAfterDiagnosis: false, turnaroundTime: "3–5 hours", warrantyDays: null, active: true },
  { id: "rep-iphone13-battery", deviceBrand: "Apple", deviceModel: "iPhone 13", issueType: "Battery", estimatedPriceBdt: 3500, isQuoteAfterDiagnosis: false, turnaroundTime: "1–2 hours", warrantyDays: null, active: true },
  { id: "rep-iphone13-port", deviceBrand: "Apple", deviceModel: "iPhone 13", issueType: "Charging Port", estimatedPriceBdt: 2500, isQuoteAfterDiagnosis: false, turnaroundTime: "2–4 hours", warrantyDays: null, active: true },
  { id: "rep-iphone13-board", deviceBrand: "Apple", deviceModel: "iPhone 13", issueType: "Motherboard/IC", estimatedPriceBdt: null, isQuoteAfterDiagnosis: true, turnaroundTime: "1–3 working days after diagnosis", warrantyDays: null, active: true },
  { id: "rep-samsung-a-display", deviceBrand: "Samsung", deviceModel: "Galaxy A-series (model confirmation required)", issueType: "Display", estimatedPriceBdt: 4500, isQuoteAfterDiagnosis: false, turnaroundTime: "3–6 hours", warrantyDays: null, active: true },
  { id: "rep-samsung-a-battery", deviceBrand: "Samsung", deviceModel: "Galaxy A-series (model confirmation required)", issueType: "Battery", estimatedPriceBdt: 2200, isQuoteAfterDiagnosis: false, turnaroundTime: "1–2 hours", warrantyDays: null, active: true },
  { id: "rep-xiaomi-redmi-port", deviceBrand: "Xiaomi", deviceModel: "Redmi Note 13 (model confirmation required)", issueType: "Charging Port", estimatedPriceBdt: 1500, isQuoteAfterDiagnosis: false, turnaroundTime: "2–4 hours", warrantyDays: null, active: true },
  { id: "unlock-country", deviceBrand: "Phone Unlock", deviceModel: "Country / Region Unlock", issueType: "Other", estimatedPriceBdt: 1200, isQuoteAfterDiagnosis: true, turnaroundTime: "1–3 working days after eligibility check", warrantyDays: null, active: true },
  { id: "unlock-frp", deviceBrand: "Phone Unlock", deviceModel: "FRP Lock Service", issueType: "Other", estimatedPriceBdt: 1000, isQuoteAfterDiagnosis: true, turnaroundTime: "Same day to 2 working days after eligibility check", warrantyDays: null, active: true },
  { id: "unlock-network", deviceBrand: "Phone Unlock", deviceModel: "Carrier / Network Unlock", issueType: "Other", estimatedPriceBdt: 1500, isQuoteAfterDiagnosis: true, turnaroundTime: "1–5 working days after eligibility check", warrantyDays: null, active: true },
];
