import { createClient } from "@/lib/supabase/server"
import { formatCurrency, formatDate } from "@/lib/utils"
import { InvoiceStatusBadge } from "@/components/invoice/InvoiceStatusBadge"
import { InvoiceStatus } from "@/types/invoice.types"
import Link from "next/link"
import { Plus, FileText, ArrowRight } from "lucide-react"

export default async function InvoicesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: invoices } = await supabase
    .from("invoices")
    .select("*")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false })

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Invoices</h1>
          <p className="text-gray-500 text-sm mt-0.5">{invoices?.length ?? 0} total</p>
        </div>
        <Link
          href="/invoices/new"
          className="inline-flex items-center gap-1.5 gradient-animate text-white text-sm font-semibold px-3 sm:px-4 py-2 rounded-xl shadow-md hover:opacity-90 transition-opacity"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">New Invoice</span>
          <span className="sm:hidden">New</span>
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {!invoices?.length ? (
          <div className="text-center py-16 px-6">
            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText className="w-7 h-7 text-indigo-300" />
            </div>
            <p className="font-semibold text-gray-700 mb-1">No invoices yet</p>
            <p className="text-sm text-gray-400 mb-5">Create your first AI-powered invoice</p>
            <Link
              href="/invoices/new"
              className="inline-flex items-center gap-2 gradient-animate text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md hover:opacity-90 transition-opacity"
            >
              <Plus className="w-4 h-4" /> Create Invoice
            </Link>
          </div>
        ) : (
          <>
            {/* Desktop table — hidden on mobile */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {["Invoice", "Client", "Date", "Due", "Status", "Amount"].map((h, i) => (
                      <th
                        key={h}
                        className={`px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider ${i === 5 ? "text-right" : "text-left"}`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-indigo-50/30 transition-colors group">
                      <td className="px-5 py-3.5">
                        <Link href={`/invoices/${inv.id}`} className="font-semibold text-indigo-600 hover:text-indigo-800">
                          {inv.invoice_number}
                        </Link>
                      </td>
                      <td className="px-5 py-3.5 text-gray-700 font-medium">{inv.client_name}</td>
                      <td className="px-5 py-3.5 text-gray-500 text-xs">{formatDate(inv.issue_date)}</td>
                      <td className="px-5 py-3.5 text-gray-500 text-xs">{inv.due_date ? formatDate(inv.due_date) : "—"}</td>
                      <td className="px-5 py-3.5"><InvoiceStatusBadge status={inv.status as InvoiceStatus} /></td>
                      <td className="px-5 py-3.5 text-right font-bold text-gray-900">{formatCurrency(inv.total, inv.currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile card list — hidden on sm+ */}
            <div className="sm:hidden divide-y divide-gray-50">
              {invoices.map((inv) => (
                <Link
                  key={inv.id}
                  href={`/invoices/${inv.id}`}
                  className="flex items-center justify-between px-4 py-4 hover:bg-indigo-50/30 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4 text-indigo-500" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-900 text-sm truncate">{inv.client_name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{inv.invoice_number} · {formatDate(inv.issue_date)}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0 ml-3">
                    <span className="font-bold text-gray-900 text-sm">{formatCurrency(inv.total, inv.currency)}</span>
                    <InvoiceStatusBadge status={inv.status as InvoiceStatus} />
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
