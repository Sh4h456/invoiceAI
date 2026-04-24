"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import {
  Sparkles, FileText, Download, Shield, Clock, TrendingUp,
  ArrowRight, CheckCircle, ChevronRight, Zap, Layers, Globe,
} from "lucide-react"
import Navbar from "@/components/layout/Navbar"

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

const FEATURES = [
  {
    icon: Sparkles,
    title: "Natural Language AI",
    desc: "Type like you're texting a friend. Our AI understands context — rates, hours, clients, net terms — and extracts every detail automatically without forms.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-100",
    gradient: "from-indigo-500 to-violet-500",
    details: ["Extracts client name, rates & hours", "Auto-calculates due dates from net terms", "Handles multi-line descriptions", "Supports any currency or tax format"],
  },
  {
    icon: FileText,
    title: "Professional PDF Export",
    desc: "Every invoice is rendered as a pixel-perfect PDF with your brand colors, logo, and payment terms — ready to send to any client, anywhere.",
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
    gradient: "from-violet-500 to-purple-500",
    details: ["Custom branding & logo upload", "Clean, modern invoice layout", "Itemized line items & tax breakdown", "Shareable PDF link for clients"],
  },
  {
    icon: Download,
    title: "Instant One-Click Download",
    desc: "No waiting, no email required for your clients. Generate and download a professional PDF in under 3 seconds. Share via link or attachment.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
    gradient: "from-blue-500 to-cyan-500",
    details: ["Download in 3 seconds flat", "No client login required", "Public shareable invoice links", "Auto-saves to invoice history"],
  },
  {
    icon: Shield,
    title: "Bank-Grade Security",
    desc: "Your financial data deserves enterprise-level protection. All data is encrypted at rest and in transit on SOC 2 compliant infrastructure.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    gradient: "from-emerald-500 to-teal-500",
    details: ["AES-256 encryption at rest", "TLS 1.3 in transit", "SOC 2 Type II certified", "GDPR & CCPA compliant"],
  },
  {
    icon: Clock,
    title: "Payment Status Tracking",
    desc: "Never lose track of what you're owed. Mark invoices as sent, viewed, paid, or overdue with one click and get a real-time cash flow view.",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
    gradient: "from-amber-500 to-orange-500",
    details: ["Sent / Paid / Overdue statuses", "Overdue alerts & reminders", "Per-client payment history", "Outstanding balance summary"],
  },
  {
    icon: TrendingUp,
    title: "Revenue Analytics",
    desc: "Understand your business at a glance. See total billed, collected, and outstanding amounts, plus monthly trends on a beautiful dashboard.",
    color: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-100",
    gradient: "from-rose-500 to-pink-500",
    details: ["Monthly & yearly revenue charts", "Top clients by revenue", "Average invoice value trends", "Exportable financial reports"],
  },
  {
    icon: Globe,
    title: "Multi-Currency Support",
    desc: "Work with clients globally. InvoiceAI supports all major currencies with real-time formatting, so your invoices always look correct.",
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    border: "border-cyan-100",
    gradient: "from-cyan-500 to-sky-500",
    details: ["50+ currencies supported", "Auto currency symbol formatting", "Locale-aware number display", "Specify currency per client"],
  },
  {
    icon: Layers,
    title: "Client Management",
    desc: "Store client details once, reuse forever. Manage your entire client roster with billing addresses, contact info, and default payment terms.",
    color: "text-fuchsia-600",
    bg: "bg-fuchsia-50",
    border: "border-fuchsia-100",
    gradient: "from-fuchsia-500 to-pink-500",
    details: ["Client address book", "Default net terms per client", "Invoice history per client", "Quick-fill from saved clients"],
  },
  {
    icon: Zap,
    title: "Lightning Fast Generation",
    desc: "From description to complete invoice in under 2 seconds. No loading screens, no waiting. Just instant results every single time.",
    color: "text-yellow-600",
    bg: "bg-yellow-50",
    border: "border-yellow-100",
    gradient: "from-yellow-500 to-amber-500",
    details: ["< 2s AI parsing time", "Real-time invoice preview", "No page reloads", "Optimized for mobile too"],
  },
]

const STEPS = [
  { step: "01", title: "Describe your work", desc: "Type naturally — 'Designed logo for Acme Corp, 5 hours at $120/hr, net 15'. That's it.", color: "bg-indigo-600" },
  { step: "02", title: "AI builds the invoice", desc: "Our AI extracts the client, line items, rates, and calculates due dates automatically in under 2 seconds.", color: "bg-violet-600" },
  { step: "03", title: "Review & customize", desc: "Edit anything you want — add line items, adjust amounts, upload your logo.", color: "bg-purple-600" },
  { step: "04", title: "Download & send PDF", desc: "Hit save, download a pixel-perfect PDF, and send it directly to your client.", color: "bg-blue-600" },
]

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-20 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-40 animate-blob" />
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-purple-100 rounded-full blur-3xl opacity-40 animate-blob delay-300" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 animate-slide-up">
            <Sparkles className="w-3.5 h-3.5" /> Everything you need, nothing you don&apos;t
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 animate-slide-up delay-100">
            Powerful features for{" "}
            <span className="shimmer-text">serious freelancers</span>
          </h1>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-up delay-200">
            Every feature in InvoiceAI is designed to save you time and make you look more professional to clients.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-300">
            <Link
              href="/signup"
              className="group flex items-center justify-center gap-2 gradient-animate text-white font-bold px-8 py-4 rounded-2xl text-base shadow-xl hover:shadow-indigo-200 hover:scale-105 transition-all"
            >
              Start for Free <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FEATURE GRID ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
              All Features
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              Built to handle <span className="shimmer-text">every detail</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              From AI parsing to analytics — everything works together seamlessly.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc, color, bg, border, gradient, details }, i) => (
              <Reveal key={title} delay={i * 60}>
                <div className={`bg-white rounded-2xl border ${border} p-6 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 h-full flex flex-col group`}>
                  <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 ${color}`} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5 flex-1">{desc}</p>
                  <ul className="space-y-1.5">
                    {details.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className={`h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${gradient} rounded-full mt-5 transition-all duration-500`} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              From prompt to PDF in <span className="shimmer-text">4 steps</span>
            </h2>
            <p className="text-gray-500 text-lg">The simplest invoicing workflow you&apos;ve ever used.</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STEPS.map(({ step, title, desc, color }, i) => (
              <Reveal key={step} delay={i * 100}>
                <div className="flex gap-5 items-start bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                  <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center text-white font-black text-sm flex-shrink-0 shadow-lg`}>
                    {step}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base mb-1">{title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHECKLIST ── */}
      <section className="py-16 bg-gradient-to-b from-indigo-50 to-white border-t border-indigo-100">
        <div className="max-w-4xl mx-auto px-6">
          <Reveal className="text-center mb-10">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Everything included, free forever</h2>
            <p className="text-gray-500">No hidden tiers. No paywalls. All features available on the free plan.</p>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "AI invoice generation", "Professional PDF export", "Tax & discount support",
              "Invoice history", "Multi-currency", "Client management",
              "Payment tracking", "Revenue analytics",
            ].map((f) => (
              <Reveal key={f}>
                <div className="flex items-center gap-2.5 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm hover:border-indigo-200 transition-colors">
                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-700">{f}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden p-12 text-center gradient-animate shadow-2xl">
              <div className="absolute inset-0 bg-black/10" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-5">
                  <Zap className="w-3.5 h-3.5" /> Free forever · No credit card required
                </div>
                <h2 className="text-4xl font-extrabold text-white mb-4">Ready to try every feature?</h2>
                <p className="text-white/80 text-lg mb-8">Create your free account and generate your first invoice in under a minute.</p>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 bg-white text-indigo-700 font-bold px-8 py-4 rounded-2xl text-base hover:scale-105 hover:shadow-xl transition-all"
                >
                  Get started for free <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-white border-t border-gray-100 py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 gradient-animate rounded-lg flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-gray-800">InvoiceAI</span>
          </div>
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} InvoiceAI. Built with Next.js &amp; Gemini AI.</p>
          <div className="flex items-center gap-5 text-sm text-gray-400">
            <Link href="/login" className="hover:text-gray-700 transition-colors">Sign in</Link>
            <Link href="/signup" className="hover:text-gray-700 transition-colors">Sign up</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
