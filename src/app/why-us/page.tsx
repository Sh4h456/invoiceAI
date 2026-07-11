"use client"

import { useEffect, useRef, useState } from "react"
import {
  Shield, Star, TrendingUp, Zap, Check, X,
  Clock, Users, Award, Headphones,
} from "lucide-react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import PageHero from "@/components/marketing/PageHero"
import CtaBanner from "@/components/marketing/CtaBanner"
import { Reveal, Stagger, StaggerItem } from "@/components/marketing/motion"

function Counter({ end, suffix = "", duration = 1800 }: { end: number; suffix?: string; duration?: number }) {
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

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

const STATS = [
  { end: 10000, suffix: "+", label: "Active users", sub: "freelancers & agencies" },
  { end: 94, suffix: "%", label: "Satisfaction rate", sub: "from user surveys" },
  { end: 250000, suffix: "+", label: "Invoices generated", sub: "and counting" },
  { end: 30, suffix: "s", label: "Avg. invoice time", sub: "vs. 30 min manually" },
  { end: 99, suffix: ".9%", label: "Uptime SLA", sub: "always available" },
  { end: 4, suffix: ".9★", label: "Average rating", sub: "from 2,000+ reviews" },
]

const TRUST = [
  { icon: Shield, title: "SOC 2 Type II certified", desc: "Independently audited. Your data is protected by the same standards used by Fortune 500 companies." },
  { icon: Award, title: "4.9/5 star rating", desc: "Over 2,000 verified reviews across Trustpilot, G2, and the App Store — consistently rated best-in-class." },
  { icon: TrendingUp, title: "99.9% uptime SLA", desc: "Infrastructure built on Vercel Edge and Supabase, with automatic failover. We're there when you need us." },
  { icon: Headphones, title: "Human support", desc: "Real people answer your questions in under 4 hours. No bots, no generic FAQ responses — just help." },
  { icon: Clock, title: "30-second invoices", desc: "Average invoice creation time is 30 seconds. The fastest invoicing tool on the market, benchmarked." },
  { icon: Users, title: "10,000+ freelancers", desc: "Designers, developers, consultants, and agencies worldwide rely on InvoiceAI to run their billing." },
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
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      <PageHero
        eyebrow={<><Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" /> Why 10,000+ freelancers chose InvoiceAI</>}
        title={<>Numbers that{" "}<span className="font-display-italic text-glow">speak for themselves.</span></>}
        sub="We built InvoiceAI because invoicing was the most tedious part of freelancing. These are the results."
        cta="Try it free"
      />

      {/* ── STATS ── */}
      <section className="py-20 border-t border-white/[0.06] bg-surface/60">
        <div className="max-w-5xl mx-auto px-6">
          <Stagger className="grid grid-cols-2 md:grid-cols-3 gap-4" gap={0.06}>
            {STATS.map(({ end, suffix, label, sub }) => (
              <StaggerItem key={label}>
                <div className="panel rounded-2xl p-7 text-center h-full hover:border-white/[0.14] transition-colors duration-300">
                  <div className="text-3xl font-semibold tracking-tight text-white font-mono mb-2">
                    <Counter end={end} suffix={suffix} />
                  </div>
                  <div className="text-sm font-medium text-zinc-300 mb-0.5">{label}</div>
                  <div className="text-xs text-zinc-600">{sub}</div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── TRUST PILLARS ── */}
      <section className="py-24 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <p className="text-sm font-medium text-brand-400 mb-3">Why we&apos;re different</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white mb-3">
              Built on trust,{" "}
              <span className="font-display-italic text-glow">proven by results.</span>
            </h2>
            <p className="text-zinc-500 text-lg max-w-2xl mx-auto">
              Every decision we make is about saving you time and building your client&apos;s confidence.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" gap={0.06}>
            {TRUST.map(({ icon: Icon, title, desc }) => (
              <StaggerItem key={title}>
                <div className="panel rounded-2xl p-7 h-full group hover:border-white/[0.14] hover:-translate-y-0.5 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center mb-5 group-hover:bg-brand-500/15 group-hover:border-brand-500/20 transition-colors duration-300">
                    <Icon className="w-4.5 h-4.5 text-zinc-300 group-hover:text-brand-400 transition-colors duration-300" />
                  </div>
                  <h3 className="text-[15px] font-medium text-white mb-2">{title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── COMPARISON TABLE ── */}
      <section className="py-24 border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white mb-3">
              InvoiceAI vs.{" "}
              <span className="font-display-italic text-glow">everything else.</span>
            </h2>
            <p className="text-zinc-500 text-lg">We let the features do the talking.</p>
          </Reveal>

          <Reveal>
            <div className="panel rounded-2xl overflow-hidden">
              <div className="grid grid-cols-3 border-b border-white/[0.08] bg-white/[0.02]">
                <div className="px-6 py-4 text-sm font-medium text-zinc-500">Feature</div>
                <div className="px-6 py-4 flex justify-center items-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/15 border border-brand-500/25 text-brand-300 text-xs font-medium px-3 py-1">
                    <Zap className="w-3 h-3" fill="currentColor" /> InvoiceAI
                  </span>
                </div>
                <div className="px-6 py-4 text-center text-sm font-medium text-zinc-600 self-center">Others</div>
              </div>

              {COMPARISON.map(({ feature, us, others }, i) => (
                <div
                  key={feature}
                  className={`grid grid-cols-3 hover:bg-white/[0.02] transition-colors ${
                    i < COMPARISON.length - 1 ? "border-b border-white/[0.05]" : ""
                  }`}
                >
                  <div className="px-6 py-4 text-sm text-zinc-300">{feature}</div>
                  <div className="px-6 py-4 flex justify-center">
                    {us
                      ? <span className="w-6 h-6 rounded-full bg-brand-500/15 flex items-center justify-center"><Check className="w-3.5 h-3.5 text-brand-300" /></span>
                      : <span className="w-6 h-6 rounded-full bg-white/[0.04] flex items-center justify-center"><X className="w-3.5 h-3.5 text-zinc-600" /></span>}
                  </div>
                  <div className="px-6 py-4 flex justify-center">
                    {others
                      ? <span className="w-6 h-6 rounded-full bg-white/[0.05] flex items-center justify-center"><Check className="w-3.5 h-3.5 text-zinc-500" /></span>
                      : <span className="w-6 h-6 rounded-full bg-white/[0.03] flex items-center justify-center"><X className="w-3.5 h-3.5 text-zinc-700" /></span>}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title={<>Join{" "}<span className="font-display-italic text-glow">10,000+ freelancers.</span></>}
        sub="See why InvoiceAI is the fastest-growing invoicing tool for independent professionals."
      />

      <Footer />
    </div>
  )
}
