export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sortOrder: number;
  active: boolean;
}

export interface ProductVariant {
  id: string;
  productId: string;
  label: string;
  color: string | null;
  compatibilityTags: string[];
  sku: string;
  priceBdt: number;
  compareAtPriceBdt: number | null;
  stockQuantity: number;
  active: boolean;
}

export interface ProductImage {
  id: string;
  productId: string;
  variantId: string | null;
  storagePath: string;
  imageUrl: string | null;
  altText: string;
  sortOrder: number;
}

export interface ProductWithDetails {
  id: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  name: string;
  slug: string;
  brand: string;
  description: string;
  compatibilityTags: string[];
  warrantyText: string;
  published: boolean;
  featured: boolean;
  variants: ProductVariant[];
  images: ProductImage[];
}

export type RepairIssueType =
  | "Display"
  | "Battery"
  | "Charging Port"
  | "Motherboard/IC"
  | "Water Damage"
  | "Other";

export type RepairStatus =
  | "received"
  | "diagnosing"
  | "repairing"
  | "ready"
  | "delivered"
  | "cancelled";

export interface RepairService {
  id: string;
  deviceBrand: string;
  deviceModel: string;
  issueType: RepairIssueType;
  estimatedPriceBdt: number | null;
  isQuoteAfterDiagnosis: boolean;
  turnaroundTime: string;
  warrantyDays: number | null;
  active: boolean;
}

export interface RepairBookingRequest {
  customerName: string;
  phone: string;
  deviceBrand: string;
  deviceModel: string;
  issueType: RepairIssueType;
  issueNotes?: string;
}

export interface RepairBookingConfirmation {
  ticketNumber: string;
  customerName: string;
  deviceBrand: string;
  deviceModel: string;
  issueType: RepairIssueType;
  estimatedPriceBdt: number | null;
  isQuoteAfterDiagnosis: boolean;
  turnaroundTime: string;
  status: RepairStatus;
  isDemoMode: boolean;
  createdAt: string;
}

export interface RepairBookingRecord {
  id: string;
  ticketNumber: string;
  customerName: string;
  phone: string;
  deviceBrand: string;
  deviceModel: string;
  issueType: RepairIssueType;
  issueNotes: string | null;
  estimatedPriceBdt: number | null;
  finalQuoteBdt: number | null;
  publicNotes: string | null;
  internalNotes: string | null;
  status: RepairStatus;
  createdAt: string;
  updatedAt: string;
}

export type DeliveryArea = "inside_dhaka" | "outside_dhaka";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface CartItem {
  variantId: string;
  productId: string;
  productSlug: string;
  productName: string;
  imageUrl?: string | null;
  variantLabel: string;
  sku: string;
  priceBdt: number;
  quantity: number;
  maxStock: number;
}

export interface OrderItemRecord {
  id: string;
  variantId: string | null;
  productNameSnapshot: string;
  variantLabelSnapshot: string;
  unitPriceBdt: number;
  quantity: number;
  lineTotalBdt: number;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryArea: DeliveryArea;
  deliveryAddress: string;
  customerNote: string | null;
  subtotalBdt: number;
  deliveryFeeBdt: number;
  grandTotalBdt: number;
  paymentMethod: "cod";
  paymentStatus: "unpaid" | "paid" | "refunded";
  orderStatus: OrderStatus;
  courierName: string | null;
  trackingNumber: string | null;
  items: OrderItemRecord[];
  createdAt: string;
  updatedAt: string;
}
