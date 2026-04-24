import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { formatCurrency, formatDate } from "@/lib/utils"
import { InvoiceStatusBadge } from "@/components/invoice/InvoiceStatusBadge"
import { InvoiceStatus, InvoiceItem } from "@/types/invoice.types"
import { InvoiceActions } from "@/components/invoice/InvoiceActions"
import { ArrowLeft, Building2 } from "lucide-react"
import Link from "next/link"

export default async function InvoiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const [{ data: invoice }, { data: profile }] = await Promise.all([
    supabase
      .from("invoices")
      .select("*, invoice_items(*)")
      .eq("id", id)
      .eq("user_id", user!.id)
      .single(),
    supabase.from("profiles").select("*").eq("id", user!.id).single(),
  ])

  if (!invoice) notFound()

  const items: InvoiceItem[] = invoice.invoice_items ?? []

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link href="/invoices" className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{invoice.invoice_number}</h1>
            <InvoiceStatusBadge status={invoice.status as InvoiceStatus} />
          </div>
          <p className="text-sm text-gray-500 mt-0.5">
            Created {formatDate(invoice.created_at)}
          </p>
        </div>
        <InvoiceActions invoice={invoice} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Invoice */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {/* Invoice Header */}
            <div className="px-8 py-6 border-b border-gray-100 flex justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Building2 className="w-4 h-4 text-indigo-600" />
                  <span className="font-bold text-gray-900 text-lg">
                    {profile?.company_name ?? "Your Company"}
                  </span>
                </div>
                {profile?.address_line1 && (
                  <p className="text-sm text-gray-400">{profile.address_line1}</p>
                )}
                {profile?.email && (
                  <p className="text-sm text-gray-400">{profile.email}</p>
                )}
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-indigo-600">INVOICE</div>
                <div className="text-sm text-gray-400 mt-1">
                  #{invoice.invoice_number}
                </div>
              </div>
            </div>

            {/* Bill To + Dates */}
            <div className="px-8 py-5 border-b border-gray-100 flex justify-between">
              <div>
                <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Bill To</div>
                <div className="font-semibold text-gray-900">{invoice.client_name}</div>
                {invoice.client_email && <div className="text-sm text-gray-500">{invoice.client_email}</div>}
                {invoice.client_address && <div className="text-sm text-gray-500">{invoice.client_address}</div>}
              </div>
              <div className="text-right space-y-1 text-sm">
                <div>
                  <span className="text-gray-400">Issue Date: </span>
                  <span className="text-gray-700 font-medium">{formatDate(invoice.issue_date)}</span>
                </div>
                {invoice.due_date && (
                  <div>
                    <span className="text-gray-400">Due Date: </span>
                    <span className="text-gray-700 font-medium">{formatDate(invoice.due_date)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Line Items */}
            <div className="px-8 py-5">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-2 text-xs font-medium text-gray-400 uppercase tracking-wide">Description</th>
                    <th className="text-right py-2 text-xs font-medium text-gray-400 uppercase tracking-wide">Qty</th>
                    <th className="text-right py-2 text-xs font-medium text-gray-400 uppercase tracking-wide">Rate</th>
                    <th className="text-right py-2 text-xs font-medium text-gray-400 uppercase tracking-wide">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, i) => (
                    <tr key={i} className="border-b border-gray-50">
                      <td className="py-3 text-gray-700">{item.description}</td>
                      <td className="py-3 text-right text-gray-500">
                        {item.quantity} {item.unit ?? ""}
                      </td>
                      <td className="py-3 text-right text-gray-500">
                        {formatCurrency(item.unit_price, invoice.currency)}
                      </td>
                      <td className="py-3 text-right font-medium text-gray-900">
                        {formatCurrency(item.amount, invoice.currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="px-8 pb-6 flex justify-end">
              <div className="w-56 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Subtotal</span>
                  <span>{formatCurrency(invoice.subtotal, invoice.currency)}</span>
                </div>
                {invoice.tax_rate > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Tax ({invoice.tax_rate}%)</span>
                    <span>{formatCurrency(invoice.tax_amount, invoice.currency)}</span>
                  </div>
                )}
                {invoice.discount_amount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Discount</span>
                    <span className="text-green-600">-{formatCurrency(invoice.discount_amount, invoice.currency)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-base border-t border-gray-200 pt-2">
                  <span>Total</span>
                  <span className="text-indigo-600">{formatCurrency(invoice.total, invoice.currency)}</span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {invoice.notes && (
              <div className="px-8 pb-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Notes</div>
                  <p className="text-sm text-gray-600">{invoice.notes}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar: AI prompt info */}
        <div className="space-y-4">
          {invoice.ai_prompt && (
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4">
              <div className="text-xs text-indigo-500 uppercase tracking-wide mb-2 font-medium">AI Generated From</div>
              <p className="text-sm text-indigo-700 italic">&ldquo;{invoice.ai_prompt}&rdquo;</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
