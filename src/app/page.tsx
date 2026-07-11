"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight, Sparkles, FileText, Download, Shield, Clock,
  TrendingUp, Star, Check, Zap,
} from "lucide-react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Reveal, Stagger, StaggerItem } from "@/components/marketing/motion"

const EASE = [0.22, 1, 0.36, 1] as const

/* ─── animated counter ─── */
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

/* ─── hero typing demo ─── */
function TypingDemo() {
  const fullText = "Worked 8 hours at $75/hr for John, net 30"
  const [typed, setTyped] = useState("")
  const [showInvoice, setShowInvoice] = useState(false)

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      if (i <= fullText.length) {
        setTyped(fullText.slice(0, i))
        i++
      } else {
        clearInterval(timer)
        setTimeout(() => setShowInvoice(true), 350)
      }
    }, 42)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative">
      {/* glow bed */}
      <div className="absolute -inset-6 bg-brand-500/20 blur-3xl rounded-full opacity-60 pointer-events-none" />

      <div className="relative border-beam rounded-2xl">
        <div className="glass rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
          {/* window chrome */}
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <div className="flex-1 mx-4 h-6 rounded-md bg-white/[0.04] flex items-center px-3">
              <span className="text-[11px] text-zinc-600 font-mono">invoiceai.app/invoices/new</span>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            {/* prompt */}
            <div className="rounded-xl border border-brand-500/25 bg-brand-500/[0.07] p-4 mb-4">
              <div className="flex items-center gap-2 mb-2.5">
                <Sparkles className="w-3.5 h-3.5 text-brand-400" />
                <span className="text-[11px] font-medium tracking-wide uppercase text-brand-300">Describe your work</span>
              </div>
              <p className="font-mono text-sm text-zinc-200 min-h-5">
                {typed}
                <span className="animate-caret text-brand-400">▏</span>
              </p>
            </div>

            {/* generated invoice */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={showInvoice ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE }}
              className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-5"
            >
              <div className="flex justify-between items-start mb-5">
                <div>
                  <div className="text-[10px] tracking-widest text-zinc-600 mb-1">FROM</div>
                  <div className="text-sm font-medium text-zinc-200">Your Company</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold tracking-tight text-white">Invoice</div>
                  <div className="text-[11px] text-zinc-500 font-mono">INV-0001 · due in 30 days</div>
                </div>
              </div>
              <div className="text-[10px] tracking-widest text-zinc-600 mb-1">BILL TO</div>
              <div className="text-sm font-medium text-zinc-200 mb-4">John</div>
              <div className="rounded-lg border border-white/[0.06] overflow-hidden mb-4">
                <div className="grid grid-cols-4 text-[11px] text-zinc-500 px-3 py-2 border-b border-white/[0.06] bg-white/[0.02]">
                  <span className="col-span-2">Description</span>
                  <span className="text-right">Qty</span>
                  <span className="text-right">Amount</span>
                </div>
                <div className="grid grid-cols-4 text-xs text-zinc-300 px-3 py-2.5">
                  <span className="col-span-2">Professional services</span>
                  <span className="text-right font-mono">8 hrs</span>
                  <span className="text-right font-mono">$600.00</span>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="text-right space-y-1.5">
                  <div className="flex gap-10 text-xs text-zinc-500">
                    <span>Subtotal</span><span className="font-mono">$600.00</span>
                  </div>
                  <div className="flex gap-10 text-sm font-medium text-white border-t border-white/[0.08] pt-1.5">
                    <span>Total</span><span className="font-mono text-brand-300">$600.00</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* floating chip */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={showInvoice ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
        className="absolute -right-3 sm:-right-8 -bottom-4 animate-float-y"
      >
        <div className="glass rounded-xl px-4 py-3 flex items-center gap-2.5 shadow-xl">
          <div className="w-7 h-7 rounded-lg bg-emerald-400/15 flex items-center justify-center">
            <Download className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div>
            <div className="text-xs font-medium text-white">PDF ready</div>
            <div className="text-[10px] text-zinc-500">generated in 1.8s</div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

const FEATURES = [
  {
    icon: FileText,
    title: "Client-ready PDFs",
    desc: "Pixel-perfect invoices with your brand — downloaded in one click, no login wall for clients.",
  },
  {
    icon: Shield,
    title: "Bank-grade security",
    desc: "Encrypted at rest and in transit on SOC 2 compliant infrastructure.",
  },
  {
    icon: Clock,
    title: "Payment tracking",
    desc: "Sent, paid, overdue — a clear picture of your cash flow at all times.",
  },
  {
    icon: TrendingUp,
    title: "Revenue analytics",
    desc: "Total billed, collected, and outstanding — at a glance.",
  },
]

const TESTIMONIALS = [
  {
    name: "Sarah Chen",
    role: "Freelance Designer",
    avatar: "SC",
    text: "I used to spend 30 minutes on each invoice. Now I just type what I did and it's done in 5 seconds. Absolutely game-changing.",
  },
  {
    name: "Marcus Reid",
    role: "Software Consultant",
    avatar: "MR",
    text: "The AI actually understands context. 'Worked net 30' auto-sets the due date. It's like having an accountant on speed dial.",
  },
  {
    name: "Priya Sharma",
    role: "Marketing Agency Owner",
    avatar: "PS",
    text: "Our team invoices 3x faster. The PDF quality looks more professional than anything we had before.",
  },
]

export default function LandingPage() {
  const reduce = useReducedMotion()

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-36 pb-24 sm:pt-44 sm:pb-32">
        <div className="absolute inset-0 bg-spotlight pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-[640px] bg-linegrid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="inline-flex items-center gap-2 glass rounded-full pl-1.5 pr-4 py-1.5 mb-8"
            >
              <span className="flex items-center gap-1 rounded-full bg-brand-500/20 text-brand-300 text-[11px] font-medium px-2.5 py-0.5">
                <Sparkles className="w-3 h-3" /> AI
              </span>
              <span className="text-xs text-zinc-400">
                Trusted by 10,000+ freelancers
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: reduce ? 0 : 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
              className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.03em] leading-[1.04] text-white mb-6"
            >
              Invoice in{" "}
              <span className="font-display-italic text-glow">plain English.</span>
              <br />
              Get paid faster.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: reduce ? 0 : 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: EASE }}
              className="text-lg sm:text-xl text-zinc-400 leading-relaxed max-w-xl mx-auto mb-10"
            >
              Describe your work the way you&apos;d text a friend. InvoiceAI turns it
              into a professional, client-ready PDF invoice in seconds.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease: EASE }}
              className="flex flex-col sm:flex-row gap-3 justify-center"
            >
              <Link
                href="/signup"
                className="group inline-flex items-center justify-center gap-2 bg-white text-zinc-950 font-medium px-7 py-3 rounded-xl hover:bg-zinc-200 transition-colors"
              >
                Start for free
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 glass text-zinc-200 font-medium px-7 py-3 rounded-xl hover:bg-white/[0.07] transition-colors"
              >
                See it in action
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-xs text-zinc-600 mt-5"
            >
              Free forever · No credit card required
            </motion.p>
          </div>

          {/* demo */}
          <motion.div
            id="demo"
            initial={{ opacity: 0, y: reduce ? 0 : 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
            className="max-w-2xl mx-auto"
          >
            <TypingDemo />
          </motion.div>
        </div>
      </section>

      {/* ── METRICS ── */}
      <section className="border-y border-white/[0.06] bg-surface/60">
        <div className="max-w-5xl mx-auto px-6 py-14">
          <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-y-10">
            {[
              { end: 10000, suffix: "+", label: "Active users" },
              { end: 250000, suffix: "+", label: "Invoices generated" },
              { end: 94, suffix: "%", label: "Satisfaction rate" },
              { end: 30, suffix: "s", label: "Average invoice time" },
            ].map(({ end, suffix, label }, i) => (
              <StaggerItem
                key={label}
                className={`text-center ${i > 0 ? "md:border-l md:border-white/[0.06]" : ""}`}
              >
                <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-white font-mono mb-1.5">
                  <Counter end={end} suffix={suffix} />
                </div>
                <div className="text-sm text-zinc-500">{label}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── FEATURES (bento) ── */}
      <section className="py-24 sm:py-32">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="max-w-2xl mb-16">
            <p className="text-sm font-medium text-brand-400 mb-3">Everything included</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-white leading-tight mb-4">
              Built for people who&apos;d rather be{" "}
              <span className="font-display-italic text-glow">working.</span>
            </h2>
            <p className="text-lg text-zinc-400 leading-relaxed">
              Every feature exists to get the invoice out of your way —
              nothing you don&apos;t need.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* hero card */}
            <StaggerItem className="md:col-span-2">
              <div className="panel rounded-2xl p-7 h-full relative overflow-hidden group hover:border-white/[0.14] transition-colors duration-300">
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-500/10 blur-3xl rounded-full pointer-events-none" />
                <div className="w-10 h-10 rounded-xl bg-brand-500/15 border border-brand-500/20 flex items-center justify-center mb-5">
                  <Sparkles className="w-4.5 h-4.5 text-brand-400" />
                </div>
                <h3 className="text-lg font-medium text-white mb-2">Natural language AI</h3>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-md mb-6">
                  Type like you&apos;re texting. The AI extracts clients, rates, hours,
                  taxes, and due dates automatically — no forms, no fields.
                </p>
                <div className="rounded-xl border border-white/[0.07] bg-background/60 p-4 font-mono text-xs space-y-2.5">
                  <div className="text-zinc-500">
                    <span className="text-brand-400">→</span> &ldquo;Logo design for Acme, 5h at $120, net 15&rdquo;
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {["Client: Acme", "5 × $120", "Due: 15 days", "Total: $600"].map((chip) => (
                      <span key={chip} className="rounded-md bg-brand-500/10 border border-brand-500/20 text-brand-300 px-2 py-1 text-[10px]">
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>

            {FEATURES.map(({ icon: Icon, title, desc }) => (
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

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 sm:py-28 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <p className="text-sm font-medium text-brand-400 mb-3">How it works</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white">
              Prompt to PDF in{" "}
              <span className="font-display-italic text-glow">three steps.</span>
            </h2>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-4" gap={0.12}>
            {[
              { n: "01", title: "Describe your work", desc: "“Designed logo for Acme Corp, 5 hours at $120/hr, net 15.” That's it." },
              { n: "02", title: "AI builds the invoice", desc: "Client, line items, rates, and due dates — extracted in under 2 seconds." },
              { n: "03", title: "Download the PDF", desc: "Tweak anything, hit save, and send a professional PDF to your client." },
            ].map(({ n, title, desc }, i) => (
              <StaggerItem key={n}>
                <div className="relative panel rounded-2xl p-7 h-full">
                  {i < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-4 h-px bg-white/[0.12]" />
                  )}
                  <div className="font-mono text-xs text-brand-400 mb-4">{n}</div>
                  <h3 className="text-[15px] font-medium text-white mb-2">{title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 sm:py-28 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <div className="inline-flex items-center gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-300 fill-amber-300" />
              ))}
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white mb-3">
              Loved by <span className="font-display-italic text-glow">freelancers.</span>
            </h2>
            <p className="text-zinc-500">Real words from people who invoice for a living.</p>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TESTIMONIALS.map(({ name, role, avatar, text }) => (
              <StaggerItem key={name}>
                <figure className="panel rounded-2xl p-7 h-full flex flex-col">
                  <blockquote className="text-sm text-zinc-300 leading-relaxed flex-1 mb-6">
                    &ldquo;{text}&rdquo;
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-brand-500/15 border border-brand-500/25 flex items-center justify-center text-brand-300 text-xs font-medium">
                      {avatar}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">{name}</div>
                      <div className="text-xs text-zinc-500">{role}</div>
                    </div>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 sm:py-32">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] px-8 py-16 sm:py-20 text-center">
              <div className="absolute inset-0 bg-spotlight" />
              <div className="absolute inset-0 bg-dotgrid [mask-image:radial-gradient(ellipse_60%_70%_at_50%_30%,black,transparent)]" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-7">
                  <Zap className="w-3.5 h-3.5 text-brand-400" fill="currentColor" />
                  <span className="text-xs text-zinc-300">Free forever · No credit card</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-white mb-4 leading-tight">
                  Your next invoice takes{" "}
                  <span className="font-display-italic text-glow">30 seconds.</span>
                </h2>
                <p className="text-zinc-400 text-lg mb-9 max-w-md mx-auto">
                  Join 10,000+ freelancers who stopped fighting invoice forms.
                </p>
                <Link
                  href="/signup"
                  className="group inline-flex items-center gap-2 bg-white text-zinc-950 font-medium px-8 py-3.5 rounded-xl hover:bg-zinc-200 transition-colors"
                >
                  Create your free account
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-9">
                  {["AI generation", "PDF export", "Payment tracking", "Multi-currency"].map((f) => (
                    <span key={f} className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                      <Check className="w-3.5 h-3.5 text-brand-400" /> {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
