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
      {/* Hero Banner */}
      <div className={`relative overflow-hidden rounded-2xl mb-6 bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 p-5 sm:p-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
        <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-1/3 w-32 sm:w-48 h-32 sm:h-48 bg-purple-500/20 rounded-full translate-y-1/2" />

        <div className="relative z-10 flex items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-indigo-200 text-xs sm:text-sm font-medium mb-1">{greeting()}</p>
            <h1 className="text-xl sm:text-3xl font-bold text-white">{companyName ?? "Welcome back"} 👋</h1>
            <p className="text-indigo-200 mt-1 sm:mt-2 text-xs sm:text-sm">Here&apos;s your invoicing snapshot.</p>
          </div>
          <Link
            href="/invoices/new"
            className="flex-shrink-0 flex items-center gap-1.5 bg-white text-indigo-700 font-semibold px-3 py-2 sm:px-5 sm:py-2.5 rounded-xl hover:bg-indigo-50 transition-all hover:scale-105 shadow-lg text-xs sm:text-sm"
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">New Invoice</span>
            <span className="xs:hidden">New</span>
          </Link>
        </div>
      </div>

      {/* Stat Cards — 2 cols on mobile, 4 on lg */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {stats.map(({ label, value, iconName, color, bg, border, trend }, i) => {
          const Icon = ICONS[iconName]
          return (
            <div
              key={label}
              className={`bg-white rounded-2xl border ${border} p-4 sm:p-5 shadow-sm hover:shadow-md transition-all duration-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${i * 80 + 100}ms` }}
            >
              <div className="flex items-start justify-between mb-2 sm:mb-3">
                <div className={`w-8 h-8 sm:w-10 sm:h-10 ${bg} rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${color}`} />
                </div>
                {trend && (
                  <span className="hidden sm:flex items-center gap-0.5 text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">
                    <TrendingUp className="w-3 h-3" /> {trend}
                  </span>
                )}
              </div>
              <div className="text-xl sm:text-2xl font-bold text-gray-900">
                <AnimatedCounter value={value} />
              </div>
              <div className="text-[10px] sm:text-xs text-gray-500 mt-1 font-medium leading-tight">{label}</div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions — 1 col on mobile, 3 on sm */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mb-6 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        style={{ transitionDelay: "400ms" }}
      >
        {[
          { label: "New Invoice",       href: "/invoices/new", icon: Plus,       color: "text-indigo-600", bg: "bg-indigo-50 hover:bg-indigo-100 border-indigo-100" },
          { label: "View All Invoices", href: "/invoices",     icon: FileText,   color: "text-blue-600",   bg: "bg-blue-50 hover:bg-blue-100 border-blue-100"       },
          { label: "Business Settings", href: "/settings",     icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50 hover:bg-purple-100 border-purple-100" },
        ].map(({ label, href, icon: Icon, color, bg }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${bg} transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm`}
          >
            <Icon className={`w-4 h-4 flex-shrink-0 ${color}`} />
            <span className="text-sm font-medium text-gray-700">{label}</span>
          </Link>
        ))}
      </div>

      {/* Recent Invoices */}
      <div
        className={`bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        style={{ transitionDelay: "500ms" }}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-50">
          <div className="flex items-center gap-2">
            <div className="w-1 h-5 bg-indigo-500 rounded-full" />
            <h2 className="font-semibold text-gray-900 text-sm sm:text-base">Recent Invoices</h2>
          </div>
          <Link href="/invoices" className="flex items-center gap-1 text-xs sm:text-sm text-indigo-600 hover:text-indigo-800 font-medium">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="text-center py-12 sm:py-16">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-400" />
            </div>
            <p className="font-semibold text-gray-700 mb-1 text-sm sm:text-base">No invoices yet</p>
            <p className="text-xs sm:text-sm text-gray-400 mb-5 px-4">Generate your first invoice with AI in seconds</p>
            <Link
              href="/invoices/new"
              className="inline-flex items-center gap-2 bg-indigo-600 text-white text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors"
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
                className={`flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-50 last:border-0 hover:bg-indigo-50/40 transition-all duration-200 group ${mounted ? "opacity-100" : "opacity-0"}`}
                style={{ transitionDelay: `${i * 60 + 600}ms` }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-600" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-gray-900 text-sm truncate group-hover:text-indigo-700 transition-colors">
                      {inv.client_name}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5 truncate">
                      {inv.invoice_number} · {formatDate(inv.issue_date)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0 ml-2">
                  <InvoiceStatusBadge status={inv.status as InvoiceStatus} />
                  <div className="font-bold text-gray-900 text-sm tabular-nums">
                    {formatCurrency(inv.total, inv.currency)}
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-indigo-400 hidden sm:block" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
