import { z } from "zod";

export function normalizeBdPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  const national = digits.startsWith("880")
    ? digits.slice(3)
    : digits.startsWith("0")
      ? digits.slice(1)
      : digits;
  return national.length >= 10 ? `0${national.slice(-10)}` : digits;
}

export const bdPhoneSchema = z
  .string()
  .transform(normalizeBdPhone)
  .refine((val) => /^01[3-9]\d{8}$/.test(val), {
    message: "Enter a valid Bangladesh mobile number (e.g. 017XXXXXXXX).",
  });

export const deliveryAreaSchema = z.enum(["inside_dhaka", "outside_dhaka"]);

export const createOrderSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(100, "Full name is too long."),
  customerPhone: bdPhoneSchema,
  deliveryArea: deliveryAreaSchema,
  deliveryAddress: z
    .string()
    .trim()
    .min(6, "Please enter a complete delivery address.")
    .max(300, "Delivery address is too long."),
  customerNote: z
    .string()
    .trim()
    .max(300, "Note is too long.")
    .optional()
    .default(""),
  paymentMethod: z.literal("cod"),
  items: z
    .array(
      z.object({
        variantId: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .min(1, "Your cart is empty."),
});

export const trackLookupSchema = z.object({
  type: z.enum(["order", "repair"]),
  referenceNumber: z
    .string()
    .trim()
    .min(4, "Enter a valid Order or Repair Ticket number.")
    .max(40)
    .regex(/^[a-zA-Z0-9-]+$/, "Reference number can contain only letters, numbers, and hyphens."),
  phone: bdPhoneSchema,
});

export const DELIVERY_FEES_BDT = {
  inside_dhaka: 70,
  outside_dhaka: 130,
} as const;
