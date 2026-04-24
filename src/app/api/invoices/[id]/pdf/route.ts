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

  const [{ data: invoice }, { data: profile }] = await Promise.all([
    supabase
      .from("invoices")
      .select("*, invoice_items(*)")
      .eq("id", id)
      .eq("user_id", user.id)
      .single(),
    supabase.from("profiles").select("*").eq("id", user.id).single(),
  ])

  if (!invoice) return NextResponse.json({ error: "Invoice not found" }, { status: 404 })

  // Dynamic import to avoid SSR issues with react-pdf
  const [ReactPDF, React, { InvoiceDocument }] = await Promise.all([
    import("@react-pdf/renderer"),
    import("react"),
    import("@/components/pdf/InvoiceDocument"),
  ])

  const element = React.default.createElement(InvoiceDocument, {
    invoice: invoice as Parameters<typeof InvoiceDocument>[0]["invoice"],
    profile: profile as Parameters<typeof InvoiceDocument>[0]["profile"],
  })

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pdfBuffer = await ReactPDF.renderToBuffer(element as any)

  const uint8 = new Uint8Array(pdfBuffer)

  return new NextResponse(uint8, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${invoice.invoice_number}.pdf"`,
    },
  })
}
