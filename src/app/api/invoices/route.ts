import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const status = searchParams.get("status")
  const page = parseInt(searchParams.get("page") ?? "1")
  const limit = parseInt(searchParams.get("limit") ?? "20")
  const offset = (page - 1) * limit

  let query = supabase
    .from("invoices")
    .select("*, invoice_items(*)", { count: "exact" })
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1)

  if (status) {
    query = query.eq("status", status)
  }

  const { data, error, count } = await query

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ data, total: count, page, limit })
}

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body = await request.json()
  const { items, ...invoiceData } = body

  // Get next invoice number from profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("invoice_prefix, next_invoice_no")
    .eq("id", user.id)
    .single()

  const prefix = profile?.invoice_prefix ?? "INV"
  const num = profile?.next_invoice_no ?? 1
  const invoice_number = `${prefix}-${String(num).padStart(4, "0")}`

  // Compute totals
  const subtotal = (items as { amount: number }[]).reduce(
    (sum: number, item: { amount: number }) => sum + item.amount,
    0
  )
  const tax_rate = invoiceData.tax_rate ?? 0
  const tax_amount = Math.round((subtotal * tax_rate) / 100 * 100) / 100
  const discount_amount = invoiceData.discount_amount ?? 0
  const total = subtotal + tax_amount - discount_amount

  // Insert invoice
  const { data: invoice, error: invoiceError } = await supabase
    .from("invoices")
    .insert({
      ...invoiceData,
      user_id: user.id,
      invoice_number,
      subtotal,
      tax_amount,
      total,
    })
    .select()
    .single()

  if (invoiceError)
    return NextResponse.json({ error: invoiceError.message }, { status: 500 })

  // Insert line items
  if (items?.length) {
    const lineItems = items.map(
      (item: { description: string; quantity: number; unit: string; unit_price: number; amount: number }, idx: number) => ({
        ...item,
        invoice_id: invoice.id,
        user_id: user.id,
        sort_order: idx,
      })
    )
    const { error: itemsError } = await supabase
      .from("invoice_items")
      .insert(lineItems)

    if (itemsError)
      return NextResponse.json({ error: itemsError.message }, { status: 500 })
  }

  // Increment invoice number counter
  await supabase
    .from("profiles")
    .update({ next_invoice_no: num + 1 })
    .eq("id", user.id)

  // Auto-save client: find or create by name (case-insensitive)
  const clientName  = invoiceData.client_name as string
  const clientEmail = (invoiceData.client_email as string | null) || null

  const { data: existingClient } = await supabase
    .from("clients")
    .select("id")
    .eq("user_id", user.id)
    .ilike("name", clientName)
    .maybeSingle()

  let clientId: string | null = null

  if (existingClient) {
    clientId = existingClient.id
    if (clientEmail) {
      await supabase
        .from("clients")
        .update({ email: clientEmail, updated_at: new Date().toISOString() })
        .eq("id", clientId)
    }
  } else {
    const { data: newClient } = await supabase
      .from("clients")
      .insert({ user_id: user.id, name: clientName, email: clientEmail })
      .select("id")
      .single()
    clientId = newClient?.id ?? null
  }

  // Link client_id back onto the invoice
  if (clientId) {
    await supabase
      .from("invoices")
      .update({ client_id: clientId })
      .eq("id", invoice.id)
  }

  return NextResponse.json({ ...invoice, client_id: clientId }, { status: 201 })
}
