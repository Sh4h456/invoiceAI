import { createClient } from "@/lib/supabase/server"
import { formatCurrency, formatDate } from "@/lib/utils"
import { InvoiceStatusBadge } from "@/components/invoice/InvoiceStatusBadge"
import { InvoiceStatus } from "@/types/invoice.types"
import Link from "next/link"
import { Plus, FileText } from "lucide-react"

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
          <h1 className="text-xl font-semibold tracking-tight text-white">Invoices</h1>
          <p className="text-zinc-500 text-sm mt-0.5">{invoices?.length ?? 0} total</p>
        </div>
        <Link
          href="/invoices/new"
          className="inline-flex items-center gap-1.5 bg-white text-zinc-950 text-sm font-medium px-3 sm:px-4 py-2 rounded-xl hover:bg-zinc-200 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">New Invoice</span>
          <span className="sm:hidden">New</span>
        </Link>
      </div>

      <div className="panel rounded-2xl overflow-hidden">
        {!invoices?.length ? (
          <div className="text-center py-16 px-6">
            <div className="w-14 h-14 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-6 h-6 text-brand-400" />
            </div>
            <p className="font-medium text-zinc-200 mb-1">No invoices yet</p>
            <p className="text-sm text-zinc-600 mb-6">Create your first AI-powered invoice</p>
            <Link
              href="/invoices/new"
              className="inline-flex items-center gap-2 bg-white text-zinc-950 text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-zinc-200 transition-colors"
            >
              <Plus className="w-4 h-4" /> Create Invoice
            </Link>
          </div>
        ) : (
          <>
            {/* Desktop table — hidden on mobile */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-white/[0.02] border-b border-white/[0.06]">
                  <tr>
                    {["Invoice", "Client", "Date", "Due", "Status", "Amount"].map((h, i) => (
                      <th
                        key={h}
                        className={`px-5 py-3 text-[11px] font-medium text-zinc-500 uppercase tracking-wider ${i === 5 ? "text-right" : "text-left"}`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-white/[0.03] transition-colors group">
                      <td className="px-5 py-3.5">
                        <Link href={`/invoices/${inv.id}`} className="font-mono text-brand-300 hover:text-brand-400 transition-colors">
                          {inv.invoice_number}
                        </Link>
                      </td>
                      <td className="px-5 py-3.5 text-zinc-200">{inv.client_name}</td>
                      <td className="px-5 py-3.5 text-zinc-500 text-xs">{formatDate(inv.issue_date)}</td>
                      <td className="px-5 py-3.5 text-zinc-500 text-xs">{inv.due_date ? formatDate(inv.due_date) : "—"}</td>
                      <td className="px-5 py-3.5"><InvoiceStatusBadge status={inv.status as InvoiceStatus} /></td>
                      <td className="px-5 py-3.5 text-right font-mono font-medium text-white">{formatCurrency(inv.total, inv.currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile card list — hidden on sm+ */}
            <div className="sm:hidden divide-y divide-white/[0.04]">
              {invoices.map((inv) => (
                <Link
                  key={inv.id}
                  href={`/invoices/${inv.id}`}
                  className="flex items-center justify-between px-4 py-4 hover:bg-white/[0.03] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4 text-zinc-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-zinc-200 text-sm truncate">{inv.client_name}</p>
                      <p className="text-xs text-zinc-600 mt-0.5 font-mono">{inv.invoice_number} · {formatDate(inv.issue_date)}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0 ml-3">
                    <span className="font-mono font-medium text-white text-sm">{formatCurrency(inv.total, inv.currency)}</span>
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
