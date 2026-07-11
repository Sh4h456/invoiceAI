import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { formatCurrency, formatDate } from "@/lib/utils"
import { InvoiceStatusBadge } from "@/components/invoice/InvoiceStatusBadge"
import { InvoiceStatus, InvoiceItem } from "@/types/invoice.types"
import { InvoiceActions } from "@/components/invoice/InvoiceActions"
import { ArrowLeft, Building2, Sparkles } from "lucide-react"
import Link from "next/link"

export default async function InvoiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const [{ data: invoice }, { data: profile }] = await Promise.all([
    supabase.from("invoices").select("*, invoice_items(*)").eq("id", id).eq("user_id", user!.id).single(),
    supabase.from("profiles").select("*").eq("id", user!.id).single(),
  ])

  if (!invoice) notFound()
  const items: InvoiceItem[] = invoice.invoice_items ?? []

  return (
    <div>
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <Link href="/invoices" className="w-8 h-8 flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.07] hover:bg-white/[0.08] text-zinc-400 hover:text-white flex-shrink-0 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-lg sm:text-2xl font-semibold tracking-tight text-white font-mono">{invoice.invoice_number}</h1>
              <InvoiceStatusBadge status={invoice.status as InvoiceStatus} />
            </div>
            <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">Created {formatDate(invoice.created_at)}</p>
          </div>
        </div>
        {/* Actions wrap on mobile */}
        <div className="ml-11 sm:ml-0">
          <InvoiceActions invoice={invoice} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main Invoice Card */}
        <div className="lg:col-span-2">
          <div className="panel rounded-2xl overflow-hidden">

            {/* Invoice header — stacks on mobile */}
            <div className="px-5 sm:px-8 py-5 sm:py-6 border-b border-white/[0.06] flex flex-col sm:flex-row sm:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Building2 className="w-4 h-4 text-brand-400 flex-shrink-0" />
                  <span className="font-medium text-white">{profile?.company_name ?? "Your Company"}</span>
                </div>
                {profile?.address_line1 && <p className="text-sm text-zinc-500">{profile.address_line1}</p>}
                {profile?.email && <p className="text-sm text-zinc-500">{profile.email}</p>}
              </div>
              <div className="sm:text-right">
                <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">Invoice</div>
                <div className="text-sm text-zinc-500 mt-1 font-mono">#{invoice.invoice_number}</div>
              </div>
            </div>

            {/* Bill To + Dates — stacks on mobile */}
            <div className="px-5 sm:px-8 py-5 border-b border-white/[0.06] flex flex-col sm:flex-row sm:justify-between gap-4">
              <div>
                <div className="text-[10px] text-zinc-600 uppercase tracking-widest mb-1.5">Bill To</div>
                <div className="font-medium text-zinc-100">{invoice.client_name}</div>
                {invoice.client_email   && <div className="text-sm text-zinc-500">{invoice.client_email}</div>}
                {invoice.client_address && <div className="text-sm text-zinc-500">{invoice.client_address}</div>}
              </div>
              <div className="sm:text-right space-y-1 text-sm">
                <div>
                  <span className="text-zinc-600">Issue Date: </span>
                  <span className="text-zinc-300">{formatDate(invoice.issue_date)}</span>
                </div>
                {invoice.due_date && (
                  <div>
                    <span className="text-zinc-600">Due Date: </span>
                    <span className="text-zinc-300">{formatDate(invoice.due_date)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Line Items */}
            <div className="px-5 sm:px-8 py-5">
              {/* Desktop table */}
              <div className="hidden sm:block">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      {["Description", "Qty", "Rate", "Amount"].map((h, i) => (
                        <th key={h} className={`py-2 text-[11px] font-medium text-zinc-600 uppercase tracking-wider ${i === 0 ? "text-left" : "text-right"}`}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item, i) => (
                      <tr key={i} className="border-b border-white/[0.04]">
                        <td className="py-3 text-zinc-300">{item.description}</td>
                        <td className="py-3 text-right text-zinc-500 font-mono">{item.quantity} {item.unit ?? ""}</td>
                        <td className="py-3 text-right text-zinc-500 font-mono">{formatCurrency(item.unit_price, invoice.currency)}</td>
                        <td className="py-3 text-right font-mono text-zinc-100">{formatCurrency(item.amount, invoice.currency)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile line items */}
              <div className="sm:hidden space-y-3">
                {items.map((item, i) => (
                  <div key={i} className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <p className="text-sm text-zinc-200 flex-1">{item.description}</p>
                      <p className="text-sm font-mono font-medium text-white flex-shrink-0">{formatCurrency(item.amount, invoice.currency)}</p>
                    </div>
                    <p className="text-xs text-zinc-600 font-mono">
                      {item.quantity} {item.unit ?? ""} × {formatCurrency(item.unit_price, invoice.currency)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals */}
            <div className="px-5 sm:px-8 pb-6 flex justify-end">
              <div className="w-full sm:w-56 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-600">Subtotal</span>
                  <span className="text-zinc-300 font-mono">{formatCurrency(invoice.subtotal, invoice.currency)}</span>
                </div>
                {invoice.tax_rate > 0 && (
                  <div className="flex justify-between">
                    <span className="text-zinc-600">Tax ({invoice.tax_rate}%)</span>
                    <span className="text-zinc-300 font-mono">{formatCurrency(invoice.tax_amount, invoice.currency)}</span>
                  </div>
                )}
                {invoice.discount_amount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-zinc-600">Discount</span>
                    <span className="text-emerald-300 font-mono">−{formatCurrency(invoice.discount_amount, invoice.currency)}</span>
                  </div>
                )}
                <div className="flex justify-between font-medium text-base border-t border-white/[0.08] pt-2.5">
                  <span className="text-white">Total</span>
                  <span className="text-brand-300 font-mono">{formatCurrency(invoice.total, invoice.currency)}</span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {invoice.notes && (
              <div className="px-5 sm:px-8 pb-6">
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
                  <div className="text-[10px] text-zinc-600 uppercase tracking-widest mb-1.5">Notes</div>
                  <p className="text-sm text-zinc-400">{invoice.notes}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {invoice.ai_prompt && (
            <div className="rounded-2xl border border-brand-500/20 bg-brand-500/[0.06] p-5">
              <div className="flex items-center gap-1.5 text-[10px] text-brand-300 uppercase tracking-widest mb-2.5 font-medium">
                <Sparkles className="w-3 h-3" /> AI Generated From
              </div>
              <p className="text-sm text-zinc-300 italic">&ldquo;{invoice.ai_prompt}&rdquo;</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
