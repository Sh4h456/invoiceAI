"use client"

import { useEffect, useState } from "react"
import { FileText, DollarSign, Clock, AlertCircle, Plus, TrendingUp, ArrowRight } from "lucide-react"
import Link from "next/link"
import { InvoiceStatusBadge } from "@/components/invoice/InvoiceStatusBadge"
import { InvoiceStatus } from "@/types/invoice.types"
import { formatCurrency, formatDate } from "@/lib/utils"

const ICONS = { dollar: DollarSign, file: FileText, clock: Clock, alert: AlertCircle } as const
type IconName = keyof typeof ICONS

interface StatCard { label: string; value: string; iconName: IconName; color: string; bg: string; border: string; trend?: string }
interface Invoice  { id: string; client_name: string; invoice_number: string; total: number; currency: string; status: string; issue_date: string }
interface Props    { companyName: string | null; stats: StatCard[]; recent: Invoice[] }

function AnimatedCounter({ value }: { value: string }) {
  const [display, setDisplay] = useState("0")
  const isNumber = value.startsWith("$")
  useEffect(() => {
    if (!isNumber) {
      const target = parseInt(value) || 0
      let current = 0
      const step = Math.max(1, Math.floor(target / 20))
      const timer = setInterval(() => {
        current = Math.min(current + step, target)
        setDisplay(current.toString())
        if (current >= target) clearInterval(timer)
      }, 40)
      return () => clearInterval(timer)
    } else {
      const timer = setTimeout(() => setDisplay(value), 100)
      return () => clearTimeout(timer)
    }
  }, [value, isNumber])
  return <span>{display}</span>
}

export function DashboardClient({ companyName, stats, recent }: Props) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return "Good morning"
    if (h < 17) return "Good afternoon"
    return "Good evening"
  }

  return (
    <div>
      {/* Header */}
      <div
        className={`relative overflow-hidden rounded-2xl mb-5 panel p-5 sm:p-7 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
      >
        <div className="absolute inset-0 bg-spotlight opacity-70 pointer-events-none" />
        <div className="relative flex items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-zinc-500 text-xs sm:text-sm mb-1">{greeting()}</p>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
              {companyName ?? "Welcome back"}
            </h1>
            <p className="text-zinc-500 mt-1 text-xs sm:text-sm">Here&apos;s your invoicing snapshot.</p>
          </div>
          <Link
            href="/invoices/new"
            className="flex-shrink-0 flex items-center gap-1.5 bg-white text-zinc-950 font-medium px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl hover:bg-zinc-200 transition-colors text-xs sm:text-sm"
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">New Invoice</span>
            <span className="xs:hidden">New</span>
          </Link>
        </div>
      </div>

      {/* Stat Cards — 2 cols on mobile, 4 on lg */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5">
        {stats.map(({ label, value, iconName, color, bg, trend }, i) => {
          const Icon = ICONS[iconName]
          return (
            <div
              key={label}
              className={`panel rounded-2xl p-4 sm:p-5 hover:border-white/[0.14] transition-all duration-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${i * 80 + 100}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-8 h-8 sm:w-9 sm:h-9 ${bg} rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${color}`} />
                </div>
                {trend && (
                  <span className="hidden sm:flex items-center gap-0.5 text-xs text-emerald-300 font-medium bg-emerald-400/10 px-2 py-0.5 rounded-full">
                    <TrendingUp className="w-3 h-3" /> {trend}
                  </span>
                )}
              </div>
              <div className="text-lg sm:text-2xl font-semibold tracking-tight text-white font-mono">
                <AnimatedCounter value={value} />
              </div>
              <div className="text-[10px] sm:text-xs text-zinc-500 mt-1 leading-tight">{label}</div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions — 1 col on mobile, 3 on sm */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mb-5 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        style={{ transitionDelay: "400ms" }}
      >
        {[
          { label: "New Invoice",       href: "/invoices/new", icon: Plus       },
          { label: "View All Invoices", href: "/invoices",     icon: FileText   },
          { label: "Business Settings", href: "/settings",     icon: TrendingUp },
        ].map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex items-center gap-3 px-4 py-3 rounded-xl panel hover:border-white/[0.14] hover:bg-white/[0.04] transition-all duration-200"
          >
            <Icon className="w-4 h-4 flex-shrink-0 text-zinc-400 group-hover:text-brand-300 transition-colors" />
            <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">{label}</span>
            <ArrowRight className="w-3.5 h-3.5 text-zinc-700 group-hover:text-zinc-400 ml-auto transition-colors" />
          </Link>
        ))}
      </div>

      {/* Recent Invoices */}
      <div
        className={`panel rounded-2xl overflow-hidden transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        style={{ transitionDelay: "500ms" }}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-white/[0.06]">
          <h2 className="font-medium text-white text-sm sm:text-[15px]">Recent Invoices</h2>
          <Link href="/invoices" className="flex items-center gap-1 text-xs sm:text-sm text-brand-300 hover:text-brand-400 transition-colors">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="text-center py-12 sm:py-16">
            <div className="w-14 h-14 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-6 h-6 text-brand-400" />
            </div>
            <p className="font-medium text-zinc-200 mb-1 text-sm sm:text-base">No invoices yet</p>
            <p className="text-xs sm:text-sm text-zinc-600 mb-6 px-4">Generate your first invoice with AI in seconds</p>
            <Link
              href="/invoices/new"
              className="inline-flex items-center gap-2 bg-white text-zinc-950 text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-zinc-200 transition-colors"
            >
              <Plus className="w-4 h-4" /> Create Invoice
            </Link>
          </div>
        ) : (
          <div>
            {recent.map((inv, i) => (
              <Link
                key={inv.id}
                href={`/invoices/${inv.id}`}
                className={`flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-white/[0.04] last:border-0 hover:bg-white/[0.03] transition-all duration-200 group ${mounted ? "opacity-100" : "opacity-0"}`}
                style={{ transitionDelay: `${i * 60 + 600}ms` }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center flex-shrink-0">
                    <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium text-zinc-200 text-sm truncate group-hover:text-white transition-colors">
                      {inv.client_name}
                    </div>
                    <div className="text-xs text-zinc-600 mt-0.5 truncate font-mono">
                      {inv.invoice_number} · {formatDate(inv.issue_date)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0 ml-2">
                  <InvoiceStatusBadge status={inv.status as InvoiceStatus} />
                  <div className="font-medium text-white text-sm font-mono tabular-nums">
                    {formatCurrency(inv.total, inv.currency)}
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-700 group-hover:text-zinc-400 hidden sm:block transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
