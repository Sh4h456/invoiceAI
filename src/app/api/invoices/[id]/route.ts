import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { data, error } = await supabase
    .from("invoices")
    .select("*, invoice_items(*)")
    .eq("id", id)
    .eq("user_id", user.id)
    .single()

  if (error) return NextResponse.json({ error: "Invoice not found" }, { status: 404 })

  return NextResponse.json(data)
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body = await request.json()
  const { items, invoice_items, ...invoiceData } = body

  // Recompute totals
  const subtotal = (items as { amount: number }[]).reduce(
    (sum: number, item: { amount: number }) => sum + item.amount,
    0
  )
  const tax_rate = invoiceData.tax_rate ?? 0
  const tax_amount = Math.round((subtotal * tax_rate) / 100 * 100) / 100
  const discount_amount = invoiceData.discount_amount ?? 0
  const total = subtotal + tax_amount - discount_amount

  const { data: invoice, error } = await supabase
    .from("invoices")
    .update({
      ...invoiceData,
      subtotal,
      tax_amount,
      total,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  // Replace line items
  await supabase.from("invoice_items").delete().eq("invoice_id", id)

  if (items?.length) {
    const lineItems = (items as { description: string; quantity: number; unit: string | null; unit_price: number; amount: number }[]).map((item, idx) => ({
      ...item,
      invoice_id: id,
      user_id: user.id,
      sort_order: idx,
    }))
    await supabase.from("invoice_items").insert(lineItems)
  }

  return NextResponse.json(invoice)
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { error } = await supabase
    .from("invoices")
    .update({ status: "cancelled" })
    .eq("id", id)
    .eq("user_id", user.id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ success: true })
}
