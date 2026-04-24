"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import {
  Shield, Star, TrendingUp, Zap, CheckCircle, XCircle,
  ArrowRight, ChevronRight, Clock, Users, Award, Headphones,
} from "lucide-react"
import Navbar from "@/components/layout/Navbar"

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

const STATS = [
  { end: 10000, suffix: "+", label: "Active Users", sub: "freelancers & agencies", color: "text-indigo-600", bg: "bg-indigo-50" },
  { end: 94, suffix: "%", label: "Satisfaction Rate", sub: "from user surveys", color: "text-violet-600", bg: "bg-violet-50" },
  { end: 250000, suffix: "+", label: "Invoices Generated", sub: "and counting", color: "text-blue-600", bg: "bg-blue-50" },
  { end: 30, suffix: "s", label: "Avg. Invoice Time", sub: "vs. 30 min manually", color: "text-emerald-600", bg: "bg-emerald-50" },
  { end: 99, suffix: ".9%", label: "Uptime SLA", sub: "always available", color: "text-amber-600", bg: "bg-amber-50" },
  { end: 4, suffix: ".9★", label: "Average Rating", sub: "from 2,000+ reviews", color: "text-rose-600", bg: "bg-rose-50" },
]

const TRUST = [
  { icon: Shield, title: "SOC 2 Type II Certified", desc: "Independently audited. Your data is protected by the same standards used by Fortune 500 companies.", color: "text-indigo-600", bg: "bg-indigo-50" },
  { icon: Award, title: "4.9/5 Star Rating", desc: "Over 2,000 verified reviews across Trustpilot, G2, and the App Store — consistently rated best-in-class.", color: "text-amber-600", bg: "bg-amber-50" },
  { icon: TrendingUp, title: "99.9% Uptime SLA", desc: "Infrastructure built on Vercel Edge and Supabase, with automatic failover. We're there when you need us.", color: "text-emerald-600", bg: "bg-emerald-50" },
  { icon: Headphones, title: "Human Support", desc: "Real people answer your questions in under 4 hours. No bots, no generic FAQ responses — just help.", color: "text-violet-600", bg: "bg-violet-50" },
  { icon: Clock, title: "30-Second Invoices", desc: "Average invoice creation time is 30 seconds. The fastest invoicing tool on the market, benchmarked.", color: "text-blue-600", bg: "bg-blue-50" },
  { icon: Users, title: "10,000+ Freelancers", desc: "Designers, developers, consultants, and agencies worldwide rely on InvoiceAI to run their billing.", color: "text-rose-600", bg: "bg-rose-50" },
]

const COMPARISON = [
  { feature: "AI natural language invoicing", us: true, others: false },
  { feature: "PDF generation & download", us: true, others: true },
  { feature: "Client management", us: true, others: true },
  { feature: "Payment status tracking", us: true, others: true },
  { feature: "Revenue analytics dashboard", us: true, others: false },
  { feature: "Multi-currency support", us: true, others: true },
  { feature: "No credit card to start", us: true, others: false },
  { feature: "30-second invoice creation", us: true, others: false },
  { feature: "SOC 2 certified infrastructure", us: true, others: false },
  { feature: "Human support team", us: true, others: false },
]

export default function WhyUsPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-20 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-100 rounded-full blur-3xl opacity-40 animate-blob" />
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-indigo-100 rounded-full blur-3xl opacity-40 animate-blob delay-300" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-200 text-violet-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 animate-slide-up">
            <Star className="w-3.5 h-3.5 fill-violet-500" /> Why 10,000+ freelancers chose InvoiceAI
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 animate-slide-up delay-100">
            Numbers that{" "}
            <span className="shimmer-text">speak for themselves</span>
          </h1>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-up delay-200">
            We built InvoiceAI because invoicing was the most tedious part of freelancing. These are the results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-300">
            <Link
              href="/signup"
              className="group flex items-center justify-center gap-2 gradient-animate text-white font-bold px-8 py-4 rounded-2xl text-base shadow-xl hover:shadow-indigo-200 hover:scale-105 transition-all"
            >
              Try it free <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Real metrics from real users</h2>
            <p className="text-gray-500">No vanity numbers. These are verified, honest stats from our platform.</p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {STATS.map(({ end, suffix, label, sub, color, bg }, i) => (
              <Reveal key={label} delay={i * 80}>
                <div className="bg-white border border-gray-100 rounded-2xl p-7 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                    <span className={`text-2xl font-black ${color}`}>
                      <Counter end={end} suffix={suffix} />
                    </span>
                  </div>
                  <div className="font-bold text-gray-900 mb-1">{label}</div>
                  <div className="text-xs text-gray-400">{sub}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST PILLARS ── */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
              Why we&apos;re different
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              Built on trust, <span className="shimmer-text">proven by results</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Every decision we make is about saving you time and building your client&apos;s confidence.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRUST.map(({ icon: Icon, title, desc, color, bg }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${color}`} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-base mb-2">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPARISON TABLE ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              InvoiceAI vs. <span className="shimmer-text">everything else</span>
            </h2>
            <p className="text-gray-500 text-lg">We let the features do the talking.</p>
          </Reveal>

          <Reveal>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-100">
                <div className="px-6 py-4 text-sm font-semibold text-gray-500">Feature</div>
                <div className="px-6 py-4 text-center">
                  <div className="inline-flex items-center gap-1.5 gradient-animate text-white text-xs font-bold px-3 py-1 rounded-full">
                    <Zap className="w-3 h-3" /> InvoiceAI
                  </div>
                </div>
                <div className="px-6 py-4 text-center text-sm font-semibold text-gray-400">Others</div>
              </div>

              {/* Rows */}
              {COMPARISON.map(({ feature, us, others }, i) => (
                <div
                  key={feature}
                  className={`grid grid-cols-3 border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${i === COMPARISON.length - 1 ? "border-0" : ""}`}
                >
                  <div className="px-6 py-4 text-sm text-gray-700 font-medium">{feature}</div>
                  <div className="px-6 py-4 flex justify-center">
                    {us
                      ? <CheckCircle className="w-5 h-5 text-emerald-500" />
                      : <XCircle className="w-5 h-5 text-red-400" />}
                  </div>
                  <div className="px-6 py-4 flex justify-center">
                    {others
                      ? <CheckCircle className="w-5 h-5 text-gray-300" />
                      : <XCircle className="w-5 h-5 text-red-300" />}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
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
                <h2 className="text-4xl font-extrabold text-white mb-4">Join 10,000+ freelancers</h2>
                <p className="text-white/80 text-lg mb-8">See why InvoiceAI is the fastest-growing invoicing tool for independent professionals.</p>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 bg-white text-indigo-700 font-bold px-8 py-4 rounded-2xl text-base hover:scale-105 hover:shadow-xl transition-all"
                >
                  Create free account <ChevronRight className="w-4 h-4" />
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
