import { z } from "zod"

export const InvoiceItemSchema = z.object({
  description: z.string().min(1, "Description is required"),
  quantity: z.number().positive("Quantity must be positive"),
  unit: z.string().nullable().optional(),
  unit_price: z.number().nonnegative("Unit price must be non-negative"),
  amount: z.number().nonnegative(),
})

export const InvoiceFormSchema = z.object({
  client_name: z.string().min(1, "Client name is required"),
  client_email: z.string().email("Invalid email").optional().or(z.literal("")),
  client_address: z.string().optional(),
  issue_date: z.string().min(1, "Issue date is required"),
  due_date: z.string().optional(),
  currency: z.string().min(3).max(3),
  tax_rate: z.number().min(0).max(100),
  discount_amount: z.number().min(0),
  notes: z.string().optional(),
  items: z.array(InvoiceItemSchema).min(1, "At least one item is required"),
})

export const ParsedInvoiceSchema = z.object({
  client_name: z.string().nullable(),
  client_email: z.string().nullable(),
  items: z
    .array(
      z.object({
        description: z.string().min(1),
        quantity: z.number().positive(),
        unit: z.string().nullable(),
        unit_price: z.number().nonnegative(),
        amount: z.number().nonnegative(),
      })
    )
    .min(1),
  subtotal: z.number().nonnegative(),
  issue_date: z.string().nullable(),
  due_date: z.string().nullable(),
  notes: z.string().nullable(),
  currency: z.string().length(3).default("USD"),
})

export type InvoiceFormValues = z.infer<typeof InvoiceFormSchema>
