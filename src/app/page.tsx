"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import {
  Zap, ArrowRight, CheckCircle, Sparkles, FileText,
  Download, Star, Shield, Clock, TrendingUp, ChevronRight,
  Play,
} from "lucide-react"

/* ─── animated counter ─── */
function Counter({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          const ease = 1 - Math.pow(1 - progress, 3)
          setCount(Math.floor(ease * end))
          if (progress < 1) requestAnimationFrame(tick)
          else setCount(end)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [end, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

/* ─── scroll-reveal wrapper ─── */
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

const TRUSTED = [
  { name: "Google",    color: "hover:text-blue-500",   base: "text-blue-400"   },
  { name: "Microsoft", color: "hover:text-cyan-500",    base: "text-cyan-400"   },
  { name: "Stripe",    color: "hover:text-violet-500",  base: "text-violet-400" },
  { name: "Shopify",   color: "hover:text-emerald-500", base: "text-emerald-400"},
  { name: "Vercel",    color: "hover:text-gray-700",    base: "text-gray-500"   },
  { name: "Notion",    color: "hover:text-rose-500",    base: "text-rose-400"   },
]

const TESTIMONIALS = [
  {
    name: "Sarah Chen",
    role: "Freelance Designer",
    avatar: "SC",
    color: "from-purple-500 to-indigo-500",
    text: "I used to spend 30 minutes on each invoice. Now I just type what I did and it's done in 5 seconds. Absolutely game-changing.",
    stars: 5,
  },
  {
    name: "Marcus Reid",
    role: "Software Consultant",
    avatar: "MR",
    color: "from-blue-500 to-cyan-500",
    text: "The AI actually understands context. 'Worked net 30' auto-sets the due date. It's like having an accountant on speed dial.",
    stars: 5,
  },
  {
    name: "Priya Sharma",
    role: "Marketing Agency Owner",
    avatar: "PS",
    color: "from-rose-500 to-pink-500",
    text: "Our team invoices 3x faster. The PDF quality looks more professional than anything we had before.",
    stars: 5,
  },
]

const FEATURES = [
  {
    icon: Sparkles,
    title: "Natural Language AI",
    desc: "Type like you're texting. AI extracts clients, rates, hours, and due dates automatically.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-100",
  },
  {
    icon: FileText,
    title: "Professional PDF",
    desc: "Every invoice is a pixel-perfect PDF with your brand, logo, and payment terms.",
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
  },
  {
    icon: Download,
    title: "Instant Download",
    desc: "One click to download or share. No email required, no login wall for your clients.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    icon: Shield,
    title: "Bank-grade Security",
    desc: "Your data is encrypted at rest and in transit. SOC 2 compliant infrastructure.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
  {
    icon: Clock,
    title: "Payment Tracking",
    desc: "Mark invoices as sent, paid, or overdue. Get a clear picture of your cash flow.",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
  },
  {
    icon: TrendingUp,
    title: "Revenue Analytics",
    desc: "See your total billed, paid, and outstanding amounts at a glance on your dashboard.",
    color: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-100",
  },
]

export default function LandingPage() {
  const [typed, setTyped] = useState("")
  const fullText = "Worked 8 hours at $75/hr for John, net 30"

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      if (i <= fullText.length) {
        setTyped(fullText.slice(0, i))
        i++
      } else {
        clearInterval(timer)
      }
    }, 45)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">

      {/* ── NAV ── */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="w-8 h-8 gradient-animate rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
            </div>
            <span className="font-bold text-lg text-gray-900">InvoiceAI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-500">
            <Link href="/features" className="hover:text-gray-900 transition-colors">Features</Link>
            <Link href="/why-us" className="hover:text-gray-900 transition-colors">Why Us</Link>
            <Link href="/reviews" className="hover:text-gray-900 transition-colors">Reviews</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">
              Sign in
            </Link>
            <Link
              href="/signup"
              className="flex items-center gap-1.5 gradient-animate text-white text-sm font-semibold px-4 py-2 rounded-xl hover:opacity-90 transition-opacity shadow-md"
            >
              Get Started <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-40 animate-blob" />
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-purple-100 rounded-full blur-3xl opacity-40 animate-blob delay-300" />
        <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30 animate-blob delay-600" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 animate-slide-up"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Powered by Gemini AI · Trusted by 10,000+ freelancers
          </div>

          {/* Headline */}
          <h1
            className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6 animate-slide-up delay-100"
          >
            Invoice in{" "}
            <span className="shimmer-text">plain English.</span>
            <br />
            Get paid faster.
          </h1>

          <p
            className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-up delay-200"
          >
            Just describe your work. InvoiceAI turns natural language into a
            professional, client-ready PDF invoice in seconds.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up delay-300"
          >
            <Link
              href="/signup"
              className="group flex items-center justify-center gap-2 gradient-animate text-white font-bold px-8 py-4 rounded-2xl text-base shadow-xl hover:shadow-indigo-200 hover:scale-105 transition-all"
            >
              Start for Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#demo"
              className="flex items-center justify-center gap-2 bg-white border-2 border-gray-200 text-gray-700 font-semibold px-8 py-4 rounded-2xl text-base hover:border-indigo-300 hover:text-indigo-600 transition-all"
            >
              <Play className="w-4 h-4" /> See it in action
            </a>
          </div>

          {/* Live typing demo */}
          <div
            id="demo"
            className="max-w-2xl mx-auto animate-slide-up delay-400"
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
              {/* Window chrome */}
              <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="flex-1 bg-gray-200 rounded-full h-5 mx-4 flex items-center px-3">
                  <span className="text-xs text-gray-400">invoiceai.app/new</span>
                </div>
              </div>
              <div className="p-6">
                {/* AI Input */}
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-indigo-500" />
                    <span className="text-xs font-semibold text-indigo-600">AI Prompt</span>
                  </div>
                  <p className="text-gray-700 text-sm font-mono">
                    {typed}<span className="animate-pulse">|</span>
                  </p>
                </div>
                {/* Generated invoice preview */}
                <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="text-xs text-gray-400 mb-0.5">FROM</div>
                      <div className="font-bold text-gray-800">Your Company</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black text-indigo-600">INVOICE</div>
                      <div className="text-xs text-gray-400">#INV-0001 · Due May 20</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400 mb-1">BILL TO</div>
                  <div className="font-semibold text-gray-800 mb-3">John</div>
                  <div className="bg-gray-50 rounded-lg overflow-hidden mb-3">
                    <div className="grid grid-cols-4 text-xs font-medium text-gray-400 px-3 py-2 border-b border-gray-100">
                      <span className="col-span-2">Description</span><span className="text-right">Qty</span><span className="text-right">Amount</span>
                    </div>
                    <div className="grid grid-cols-4 text-xs text-gray-700 px-3 py-2.5">
                      <span className="col-span-2">Professional Services</span><span className="text-right">8 hrs</span><span className="text-right font-semibold">$600.00</span>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="text-right space-y-1">
                      <div className="flex gap-8 text-xs text-gray-500"><span>Subtotal</span><span>$600.00</span></div>
                      <div className="flex gap-8 text-sm font-bold text-indigo-600 border-t border-gray-100 pt-1"><span>Total</span><span>$600.00</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUSTED BY ── */}
      <section className="py-10 bg-gray-50 border-y border-gray-100 overflow-hidden">
        <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-widest mb-7">
          Trusted by teams at
        </p>
        <div className="relative flex">
          {/* fade edges */}
          <div className="absolute left-0 top-0 h-full w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #f9fafb, transparent)" }} />
          <div className="absolute right-0 top-0 h-full w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, #f9fafb, transparent)" }} />

          <div className="flex animate-marquee whitespace-nowrap">
            {[...TRUSTED, ...TRUSTED].map((item, i) => (
              <span
                key={i}
                className={`inline-flex items-center gap-3 mx-12 text-2xl font-black ${item.base} ${item.color} transition-colors cursor-default select-none tracking-tight`}
              >
                {item.name}
                <span className="w-1.5 h-1.5 rounded-full bg-gray-200 inline-block" />
              </span>
            ))}
          </div>
          <div className="flex animate-marquee whitespace-nowrap" aria-hidden>
            {[...TRUSTED, ...TRUSTED].map((item, i) => (
              <span
                key={i}
                className={`inline-flex items-center gap-3 mx-12 text-2xl font-black ${item.base} ${item.color} transition-colors cursor-default select-none tracking-tight`}
              >
                {item.name}
                <span className="w-1.5 h-1.5 rounded-full bg-gray-200 inline-block" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── METRICS ── */}
      <section id="metrics" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              Numbers that <span className="shimmer-text">speak for themselves</span>
            </h2>
            <p className="text-gray-500 text-lg">Real metrics from real users.</p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { end: 10000, suffix: "+", label: "Active Users", color: "text-indigo-600" },
              { end: 94, suffix: "%", label: "Satisfaction Rate", color: "text-violet-600" },
              { end: 250000, suffix: "+", label: "Invoices Generated", color: "text-blue-600" },
              { end: 30, suffix: "s", label: "Avg. Invoice Time", color: "text-emerald-600" },
            ].map(({ end, suffix, label, color }, i) => (
              <Reveal key={label} delay={i * 100}>
                <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className={`text-4xl font-black ${color} mb-1`}>
                    <Counter end={end} suffix={suffix} />
                  </div>
                  <div className="text-sm text-gray-500 font-medium">{label}</div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            {[
              { icon: Shield, text: "SOC 2 Type II Certified", sub: "Enterprise-grade security" },
              { icon: Star, text: "4.9/5 Average Rating", sub: "From 2,000+ reviews" },
              { icon: TrendingUp, text: "99.9% Uptime SLA", sub: "Always available" },
            ].map(({ icon: Icon, text, sub }) => (
              <Reveal key={text}>
                <div className="flex items-center gap-4 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-xl px-5 py-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                    <Icon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{text}</div>
                    <div className="text-xs text-gray-500">{sub}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
              Everything included
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              Built for professionals who <span className="shimmer-text">value their time</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Every feature you need, nothing you don&apos;t.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(({ icon: Icon, title, desc, color, bg, border }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className={`bg-white rounded-2xl border ${border} p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full`}>
                  <div className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className={`w-5 h-5 ${color}`} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              From prompt to PDF in <span className="shimmer-text">3 steps</span>
            </h2>
          </Reveal>
          <div className="relative">
            <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gradient-to-b from-indigo-300 to-purple-300 hidden md:block" />
            <div className="space-y-8">
              {[
                { step: "01", title: "Describe your work", desc: "Type naturally — 'Designed logo for Acme Corp, 5 hours at $120/hr, net 15'. That's it.", color: "bg-indigo-600" },
                { step: "02", title: "AI builds the invoice", desc: "Gemini AI extracts the client, line items, rates, and calculates due dates in under 2 seconds.", color: "bg-violet-600" },
                { step: "03", title: "Review, save & download PDF", desc: "Tweak anything you want, hit save, and download a professional PDF instantly.", color: "bg-blue-600" },
              ].map(({ step, title, desc, color }, i) => (
                <Reveal key={step} delay={i * 150}>
                  <div className="flex gap-6 items-start">
                    <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center text-white font-black text-sm flex-shrink-0 shadow-lg`}>
                      {step}
                    </div>
                    <div className="pt-2">
                      <h3 className="font-bold text-gray-900 text-lg mb-1">{title}</h3>
                      <p className="text-gray-500">{desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              Loved by <span className="shimmer-text">freelancers worldwide</span>
            </h2>
            <p className="text-gray-500 text-lg">Don&apos;t take our word for it.</p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, role, avatar, color, text, stars }, i) => (
              <Reveal key={name} delay={i * 120}>
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: stars }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-5">&ldquo;{text}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 bg-gradient-to-br ${color} rounded-full flex items-center justify-center text-white text-xs font-bold`}>
                      {avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">{name}</div>
                      <div className="text-xs text-gray-400">{role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden p-12 text-center gradient-animate shadow-2xl">
              <div className="absolute inset-0 bg-black/10" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-5">
                  <Zap className="w-3.5 h-3.5" /> Free forever · No credit card required
                </div>
                <h2 className="text-4xl font-extrabold text-white mb-4">
                  Start invoicing smarter today
                </h2>
                <p className="text-white/80 text-lg mb-8">
                  Join 10,000+ freelancers who bill faster with InvoiceAI.
                </p>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 bg-white text-indigo-700 font-bold px-8 py-4 rounded-2xl text-base hover:scale-105 hover:shadow-xl transition-all"
                >
                  Create your free account <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CHECKLIST ── */}
      <section className="py-14 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-widest mb-8">
            Everything you need, included free
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "AI invoice generation",
              "Professional PDF export",
              "Tax & discount support",
              "Invoice history",
              "Multi-currency",
              "Client management",
              "Payment tracking",
              "No credit card needed",
            ].map((f) => (
              <div key={f} className="flex items-center gap-2.5 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm">
                <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span className="text-sm font-medium text-gray-700">{f}</span>
              </div>
            ))}
          </div>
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
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} InvoiceAI. Built with Next.js &amp; Gemini AI.
          </p>
          <div className="flex items-center gap-5 text-sm text-gray-400">
            <Link href="/login" className="hover:text-gray-700 transition-colors">Sign in</Link>
            <Link href="/signup" className="hover:text-gray-700 transition-colors">Sign up</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
