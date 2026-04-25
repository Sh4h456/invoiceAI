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

const AVATAR_COLORS = [
  "from-indigo-500 to-violet-500", "from-blue-500 to-cyan-500",
  "from-emerald-500 to-teal-500",  "from-rose-500 to-pink-500",
  "from-amber-500 to-orange-500",  "from-fuchsia-500 to-purple-500",
]

function avatarColor(name: string) {
  return AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length]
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
          <h1 className="text-xl font-bold text-gray-900">Clients</h1>
          <p className="text-sm text-gray-400 mt-0.5">Auto-saved from invoices</p>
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

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
        {[
          { label: "Clients",        value: totalClients,              icon: Users,      color: "text-indigo-600",  bg: "bg-indigo-50"  },
          { label: "Invoices",       value: totalInvoices,             icon: FileText,   color: "text-violet-600",  bg: "bg-violet-50"  },
          { label: "Total Billed",   value: formatMoney(totalBilled),  icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50" },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 sm:p-5 flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-4">
            <div className={`w-9 h-9 sm:w-11 sm:h-11 ${bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
              <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${color}`} />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-[10px] sm:text-xs font-semibold text-gray-400 uppercase tracking-wide leading-tight">{label}</p>
              <p className="text-base sm:text-xl font-black text-gray-900 leading-tight">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Client list */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {!clients?.length ? (
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4">
              <Users className="w-7 h-7 text-indigo-300" />
            </div>
            <h3 className="font-bold text-gray-800 mb-1">No clients yet</h3>
            <p className="text-sm text-gray-400 max-w-xs mb-6">
              Clients are automatically saved the moment you create your first invoice.
            </p>
            <Link
              href="/invoices/new"
              className="inline-flex items-center gap-2 gradient-animate text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md hover:opacity-90 transition-opacity"
            >
              Create your first invoice <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <>
            {/* Desktop table header */}
            <div className="hidden sm:grid grid-cols-[auto_1fr_160px_120px_120px] gap-4 px-6 py-3 bg-gray-50 border-b border-gray-100">
              {["", "Client", "Email", "Invoices", "Total Billed"].map((h, i) => (
                <span key={i} className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">{h}</span>
              ))}
            </div>

            {/* Desktop rows */}
            <div className="hidden sm:block divide-y divide-gray-50">
              {clients.map((client) => {
                const invoices    = (client.invoices ?? []) as { id: string; total: number; status: string; currency: string; created_at: string; invoice_number: string }[]
                const clientTotal = invoices.reduce((s, i) => s + (i.total ?? 0), 0)
                const currency    = invoices[0]?.currency ?? "USD"
                const lastInvoice = invoices[0]
                const paidCount   = invoices.filter((i) => i.status === "paid").length

                return (
                  <div key={client.id} className="grid grid-cols-[auto_1fr_160px_120px_120px] gap-4 px-6 py-4 items-center hover:bg-gray-50/60 transition-colors">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${avatarColor(client.name)} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-sm font-bold">{getInitials(client.name)}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-900 text-sm truncate">{client.name}</p>
                      {lastInvoice && (
                        <p className="text-xs text-gray-400 truncate">
                          Last: {lastInvoice.invoice_number} ·{" "}
                          <span className={lastInvoice.status === "paid" ? "text-emerald-500" : lastInvoice.status === "overdue" ? "text-red-500" : lastInvoice.status === "sent" ? "text-blue-500" : "text-gray-400"}>
                            {lastInvoice.status}
                          </span>
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 min-w-0">
                      {client.email
                        ? <><Mail className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" /><span className="text-sm text-gray-500 truncate">{client.email}</span></>
                        : <span className="text-sm text-gray-300">—</span>}
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-gray-800">{invoices.length}</span>
                      <span className="text-xs text-gray-400 ml-1">({paidCount} paid)</span>
                    </div>
                    <div>
                      <span className="text-sm font-bold text-indigo-600">{formatMoney(clientTotal, currency)}</span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Mobile cards */}
            <div className="sm:hidden divide-y divide-gray-50">
              {clients.map((client) => {
                const invoices    = (client.invoices ?? []) as { id: string; total: number; status: string; currency: string }[]
                const clientTotal = invoices.reduce((s, i) => s + (i.total ?? 0), 0)
                const currency    = invoices[0]?.currency ?? "USD"

                return (
                  <div key={client.id} className="flex items-center gap-3 px-4 py-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${avatarColor(client.name)} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-sm font-bold">{getInitials(client.name)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm truncate">{client.name}</p>
                      <p className="text-xs text-gray-400 truncate">{client.email ?? "No email"}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-bold text-indigo-600">{formatMoney(clientTotal, currency)}</p>
                      <p className="text-xs text-gray-400">{invoices.length} invoice{invoices.length !== 1 ? "s" : ""}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Footer */}
            <div className="px-4 sm:px-6 py-3 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
              <span className="text-xs text-gray-400">{totalClients} client{totalClients !== 1 ? "s" : ""}</span>
              <span className="text-xs text-gray-400 hidden sm:block">
                Avg per client: <span className="font-semibold text-gray-600">{formatMoney(avgPerClient)}</span>
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
