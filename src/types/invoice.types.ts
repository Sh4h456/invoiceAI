export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue" | "cancelled"

export interface InvoiceItem {
  id?: string
  description: string
  quantity: number
  unit: string | null
  unit_price: number
  amount: number
  sort_order?: number
}

export interface Invoice {
  id: string
  user_id: string
  client_id: string | null
  invoice_number: string
  issue_date: string
  due_date: string | null
  client_name: string
  client_email: string | null
  client_address: string | null
  subtotal: number
  tax_rate: number
  tax_amount: number
  discount_amount: number
  total: number
  currency: string
  status: InvoiceStatus
  paid_at: string | null
  notes: string | null
  ai_prompt: string | null
  pdf_url: string | null
  created_at: string
  updated_at: string
  items?: InvoiceItem[]
  invoice_items?: InvoiceItem[]
}

export interface ParsedInvoice {
  client_name: string | null
  client_email: string | null
  items: {
    description: string
    quantity: number
    unit: string | null
    unit_price: number
    amount: number
  }[]
  subtotal: number
  issue_date: string | null
  due_date: string | null
  notes: string | null
  currency: string
}

export interface BusinessProfile {
  id: string
  company_name: string | null
  owner_name: string | null
  email: string | null
  phone: string | null
  website: string | null
  address_line1: string | null
  address_line2: string | null
  city: string | null
  state: string | null
  postal_code: string | null
  country: string
  tax_id: string | null
  tax_rate: number
  logo_url: string | null
  invoice_prefix: string
  next_invoice_no: number
  payment_terms: string
  payment_notes: string | null
}
