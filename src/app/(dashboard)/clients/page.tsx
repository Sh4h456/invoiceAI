import { createClient } from "@/lib/supabase/server"
import { Users, Mail, FileText, TrendingUp, ArrowRight, Plus } from "lucide-react"
import Link from "next/link"

function formatMoney(amount: number, currency = "USD") {
  const symbols: Record<string, string> = { USD: "$", EUR: "€", GBP: "£", CAD: "CA$", AUD: "A$", PKR: "₨" }
  return `${symbols[currency] ?? currency}${Number(amount).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

function getInitials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2)
}

export default async function ClientsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: clients } = await supabase
    .from("clients")
    .select("*, invoices(id, total, status, currency, created_at, invoice_number)")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false })

  const totalClients  = clients?.length ?? 0
  const totalBilled   = clients?.reduce((sum, c) => sum + (c.invoices ?? []).reduce((s: number, i: { total: number }) => s + (i.total ?? 0), 0), 0) ?? 0
  const totalInvoices = clients?.reduce((sum, c) => sum + (c.invoices?.length ?? 0), 0) ?? 0
  const avgPerClient  = totalClients > 0 ? totalBilled / totalClients : 0

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-white">Clients</h1>
          <p className="text-sm text-zinc-500 mt-0.5">Auto-saved from invoices</p>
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

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
        {[
          { label: "Clients",      value: totalClients,             icon: Users,      accent: "text-brand-300 bg-brand-500/15"    },
          { label: "Invoices",     value: totalInvoices,            icon: FileText,   accent: "text-zinc-300 bg-white/[0.06]"     },
          { label: "Total Billed", value: formatMoney(totalBilled), icon: TrendingUp, accent: "text-emerald-300 bg-emerald-400/10" },
        ].map(({ label, value, icon: Icon, accent }) => (
          <div key={label} className="panel rounded-2xl p-3 sm:p-5 flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <div className={`w-9 h-9 sm:w-10 sm:h-10 ${accent.split(" ")[1]} rounded-xl flex items-center justify-center flex-shrink-0`}>
              <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${accent.split(" ")[0]}`} />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-[10px] sm:text-xs text-zinc-500 uppercase tracking-wide leading-tight">{label}</p>
              <p className="text-base sm:text-xl font-semibold font-mono text-white leading-tight">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Client list */}
      <div className="panel rounded-2xl overflow-hidden">
        {!clients?.length ? (
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-brand-400" />
            </div>
            <h3 className="font-medium text-zinc-200 mb-1">No clients yet</h3>
            <p className="text-sm text-zinc-600 max-w-xs mb-6">
              Clients are automatically saved the moment you create your first invoice.
            </p>
            <Link
              href="/invoices/new"
              className="inline-flex items-center gap-2 bg-white text-zinc-950 text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-zinc-200 transition-colors"
            >
              Create your first invoice <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <>
            {/* Desktop table header */}
            <div className="hidden sm:grid grid-cols-[auto_1fr_160px_120px_120px] gap-4 px-6 py-3 bg-white/[0.02] border-b border-white/[0.06]">
              {["", "Client", "Email", "Invoices", "Total Billed"].map((h, i) => (
                <span key={i} className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider">{h}</span>
              ))}
            </div>

            {/* Desktop rows */}
            <div className="hidden sm:block divide-y divide-white/[0.04]">
              {clients.map((client) => {
                const invoices    = (client.invoices ?? []) as { id: string; total: number; status: string; currency: string; created_at: string; invoice_number: string }[]
                const clientTotal = invoices.reduce((s, i) => s + (i.total ?? 0), 0)
                const currency    = invoices[0]?.currency ?? "USD"
                const lastInvoice = invoices[0]
                const paidCount   = invoices.filter((i) => i.status === "paid").length

                return (
                  <div key={client.id} className="grid grid-cols-[auto_1fr_160px_120px_120px] gap-4 px-6 py-4 items-center hover:bg-white/[0.03] transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-brand-500/15 border border-brand-500/25 flex items-center justify-center flex-shrink-0">
                      <span className="text-brand-300 text-sm font-medium">{getInitials(client.name)}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-zinc-200 text-sm truncate">{client.name}</p>
                      {lastInvoice && (
                        <p className="text-xs text-zinc-600 truncate font-mono">
                          Last: {lastInvoice.invoice_number} ·{" "}
                          <span className={lastInvoice.status === "paid" ? "text-emerald-400" : lastInvoice.status === "overdue" ? "text-red-400" : lastInvoice.status === "sent" ? "text-blue-400" : "text-zinc-600"}>
                            {lastInvoice.status}
                          </span>
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 min-w-0">
                      {client.email
                        ? <><Mail className="w-3.5 h-3.5 text-zinc-700 flex-shrink-0" /><span className="text-sm text-zinc-500 truncate">{client.email}</span></>
                        : <span className="text-sm text-zinc-700">—</span>}
                    </div>
                    <div>
                      <span className="text-sm font-mono text-zinc-200">{invoices.length}</span>
                      <span className="text-xs text-zinc-600 ml-1">({paidCount} paid)</span>
                    </div>
                    <div>
                      <span className="text-sm font-mono font-medium text-brand-300">{formatMoney(clientTotal, currency)}</span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Mobile cards */}
            <div className="sm:hidden divide-y divide-white/[0.04]">
              {clients.map((client) => {
                const invoices    = (client.invoices ?? []) as { id: string; total: number; status: string; currency: string }[]
                const clientTotal = invoices.reduce((s, i) => s + (i.total ?? 0), 0)
                const currency    = invoices[0]?.currency ?? "USD"

                return (
                  <div key={client.id} className="flex items-center gap-3 px-4 py-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-500/15 border border-brand-500/25 flex items-center justify-center flex-shrink-0">
                      <span className="text-brand-300 text-sm font-medium">{getInitials(client.name)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-zinc-200 text-sm truncate">{client.name}</p>
                      <p className="text-xs text-zinc-600 truncate">{client.email ?? "No email"}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-mono font-medium text-brand-300">{formatMoney(clientTotal, currency)}</p>
                      <p className="text-xs text-zinc-600">{invoices.length} invoice{invoices.length !== 1 ? "s" : ""}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Footer */}
            <div className="px-4 sm:px-6 py-3 bg-white/[0.02] border-t border-white/[0.06] flex justify-between items-center">
              <span className="text-xs text-zinc-600">{totalClients} client{totalClients !== 1 ? "s" : ""}</span>
              <span className="text-xs text-zinc-600 hidden sm:block">
                Avg per client: <span className="font-mono text-zinc-400">{formatMoney(avgPerClient)}</span>
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
