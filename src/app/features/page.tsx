"use client"

import {
  Sparkles, FileText, Download, Shield, Clock, TrendingUp,
  Check, Zap, Layers, Globe,
} from "lucide-react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import PageHero from "@/components/marketing/PageHero"
import CtaBanner from "@/components/marketing/CtaBanner"
import { Reveal, Stagger, StaggerItem } from "@/components/marketing/motion"

const FEATURES = [
  {
    icon: Sparkles,
    title: "Natural language AI",
    desc: "Type like you're texting a friend. The AI understands context — rates, hours, clients, net terms — and extracts every detail without forms.",
    details: ["Extracts client name, rates & hours", "Auto-calculates due dates from net terms", "Handles multi-line descriptions", "Any currency or tax format"],
  },
  {
    icon: FileText,
    title: "Professional PDF export",
    desc: "Every invoice renders as a pixel-perfect PDF with your brand, logo, and payment terms — ready to send to any client, anywhere.",
    details: ["Custom branding & logo", "Clean, modern layout", "Itemized lines & tax breakdown", "Shareable PDF link"],
  },
  {
    icon: Download,
    title: "Instant one-click download",
    desc: "No waiting, no email required for your clients. Generate and download a professional PDF in under 3 seconds.",
    details: ["Download in seconds", "No client login required", "Public shareable links", "Auto-saved history"],
  },
  {
    icon: Shield,
    title: "Bank-grade security",
    desc: "Your financial data deserves enterprise-level protection — encrypted at rest and in transit on SOC 2 compliant infrastructure.",
    details: ["AES-256 encryption at rest", "TLS 1.3 in transit", "SOC 2 Type II certified", "GDPR & CCPA compliant"],
  },
  {
    icon: Clock,
    title: "Payment status tracking",
    desc: "Never lose track of what you're owed. Mark invoices sent, paid, or overdue with one click and see cash flow in real time.",
    details: ["Sent / Paid / Overdue statuses", "Overdue alerts", "Per-client payment history", "Outstanding balance summary"],
  },
  {
    icon: TrendingUp,
    title: "Revenue analytics",
    desc: "Understand your business at a glance — total billed, collected, and outstanding, plus trends on a clean dashboard.",
    details: ["Revenue overview", "Top clients by revenue", "Average invoice trends", "Exportable reports"],
  },
  {
    icon: Globe,
    title: "Multi-currency support",
    desc: "Work with clients globally. All major currencies with locale-aware formatting, so invoices always look correct.",
    details: ["50+ currencies", "Auto symbol formatting", "Locale-aware numbers", "Per-client currency"],
  },
  {
    icon: Layers,
    title: "Client management",
    desc: "Store client details once, reuse forever — billing addresses, contact info, and default payment terms in one place.",
    details: ["Client address book", "Default net terms", "Per-client invoice history", "Quick-fill from saved clients"],
  },
  {
    icon: Zap,
    title: "Lightning-fast generation",
    desc: "From description to complete invoice in under 2 seconds. No loading screens, no waiting — instant results.",
    details: ["< 2s AI parsing", "Real-time preview", "No page reloads", "Optimized for mobile"],
  },
]

const STEPS = [
  { n: "01", title: "Describe your work", desc: "Type naturally — “Designed logo for Acme Corp, 5 hours at $120/hr, net 15.” That's it." },
  { n: "02", title: "AI builds the invoice", desc: "Client, line items, rates, and due dates extracted automatically in under 2 seconds." },
  { n: "03", title: "Review & customize", desc: "Edit anything you want — add line items, adjust amounts, upload your logo." },
  { n: "04", title: "Download & send", desc: "Hit save, download a pixel-perfect PDF, and send it straight to your client." },
]

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      <PageHero
        eyebrow={<><Sparkles className="w-3.5 h-3.5 text-brand-400" /> Everything you need, nothing you don&apos;t</>}
        title={<>Powerful features for{" "}<span className="font-display-italic text-glow">serious work.</span></>}
        sub="Every feature in InvoiceAI is designed to save you time and make you look more professional to clients."
      />

      {/* ── FEATURE GRID ── */}
      <section className="py-20 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6">
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" gap={0.05}>
            {FEATURES.map(({ icon: Icon, title, desc, details }) => (
              <StaggerItem key={title}>
                <div className="panel rounded-2xl p-7 h-full flex flex-col group hover:border-white/[0.14] hover:-translate-y-0.5 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center mb-5 group-hover:bg-brand-500/15 group-hover:border-brand-500/20 transition-colors duration-300">
                    <Icon className="w-4.5 h-4.5 text-zinc-300 group-hover:text-brand-400 transition-colors duration-300" />
                  </div>
                  <h3 className="text-[15px] font-medium text-white mb-2">{title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed mb-6 flex-1">{desc}</p>
                  <ul className="space-y-2 pt-5 border-t border-white/[0.06]">
                    {details.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-xs text-zinc-400">
                        <Check className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <p className="text-sm font-medium text-brand-400 mb-3">How it works</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white mb-3">
              Prompt to PDF in{" "}
              <span className="font-display-italic text-glow">four steps.</span>
            </h2>
            <p className="text-zinc-500 text-lg">The simplest invoicing workflow you&apos;ve ever used.</p>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-4" gap={0.1}>
            {STEPS.map(({ n, title, desc }) => (
              <StaggerItem key={n}>
                <div className="panel rounded-2xl p-7 h-full flex gap-6 items-start">
                  <div className="font-mono text-sm text-brand-400 pt-0.5">{n}</div>
                  <div>
                    <h3 className="text-[15px] font-medium text-white mb-2">{title}</h3>
                    <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner
        title={<>Ready to try{" "}<span className="font-display-italic text-glow">every feature?</span></>}
        sub="Create your free account and generate your first invoice in under a minute."
      />

      <Footer />
    </div>
  )
}
