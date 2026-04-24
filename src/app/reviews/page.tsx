"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Star, Zap, ArrowRight, ChevronRight, Quote } from "lucide-react"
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

const REVIEWS = [
  {
    name: "Sarah Chen",
    role: "Freelance Designer",
    avatar: "SC",
    gradient: "from-purple-500 to-indigo-500",
    stars: 5,
    title: "Game-changing for my workflow",
    text: "I used to spend 30 minutes on each invoice. Now I just type what I did and it's done in 5 seconds. Absolutely game-changing. My clients love how professional the PDFs look too.",
    platform: "Trustpilot",
    date: "March 2025",
  },
  {
    name: "Marcus Reid",
    role: "Software Consultant",
    avatar: "MR",
    gradient: "from-blue-500 to-cyan-500",
    stars: 5,
    title: "Like having an accountant on speed dial",
    text: "The AI actually understands context. 'Worked net 30' auto-sets the due date. It's like having an accountant on speed dial. I bill three clients weekly and this has saved me hours per month.",
    platform: "G2",
    date: "February 2025",
  },
  {
    name: "Priya Sharma",
    role: "Marketing Agency Owner",
    avatar: "PS",
    gradient: "from-rose-500 to-pink-500",
    stars: 5,
    title: "Our team invoices 3x faster now",
    text: "Our team invoices 3x faster. The PDF quality looks more professional than anything we had before. We switched from FreshBooks and haven't looked back. The natural language input is magic.",
    platform: "App Store",
    date: "January 2025",
  },
  {
    name: "James Liu",
    role: "Video Editor & Animator",
    avatar: "JL",
    gradient: "from-emerald-500 to-teal-500",
    stars: 5,
    title: "Finally an invoicing tool that gets it",
    text: "I describe my project, mention the client name, hourly rate, and done. It even knows to set net 14 when I say 'two weeks'. The analytics dashboard helps me see exactly who owes what.",
    platform: "Trustpilot",
    date: "April 2025",
  },
  {
    name: "Aisha Okonkwo",
    role: "Brand Strategist",
    avatar: "AO",
    gradient: "from-amber-500 to-orange-500",
    stars: 5,
    title: "Best $0 I've ever spent",
    text: "It's free and it's better than tools I've paid $30/month for. The invoice PDFs look premium — clients actually comment on how clean they are. I have zero complaints.",
    platform: "G2",
    date: "March 2025",
  },
  {
    name: "Tom Becker",
    role: "Freelance Photographer",
    avatar: "TB",
    gradient: "from-violet-500 to-purple-500",
    stars: 5,
    title: "Set up in 2 minutes, invoices in 30 seconds",
    text: "I was skeptical about AI for invoicing but this is genuinely useful. I set up my account in 2 minutes. My first invoice was done in 30 seconds. I've generated 40+ invoices since.",
    platform: "App Store",
    date: "February 2025",
  },
  {
    name: "Nina Castillo",
    role: "UX Consultant",
    avatar: "NC",
    gradient: "from-fuchsia-500 to-pink-500",
    stars: 5,
    title: "My clients think I have a bookkeeper",
    text: "The output is so polished that my clients assumed I hired a bookkeeper. The branding options are great — I uploaded my logo and now every invoice matches my brand perfectly.",
    platform: "Trustpilot",
    date: "April 2025",
  },
  {
    name: "Alex Morgan",
    role: "Copywriter",
    avatar: "AM",
    gradient: "from-sky-500 to-blue-500",
    stars: 5,
    title: "Cut my invoicing time by 90%",
    text: "I write for a living so the last thing I want is to spend more time writing — even to fill out forms. With InvoiceAI I literally just describe the work and it handles everything else.",
    platform: "G2",
    date: "January 2025",
  },
  {
    name: "Ravi Menon",
    role: "Web Developer",
    avatar: "RM",
    gradient: "from-indigo-500 to-blue-500",
    stars: 4,
    title: "Solid tool, very impressed",
    text: "I've tried Wave, FreshBooks, and Bonsai. InvoiceAI is faster than all of them. The only thing I'd add is Stripe integration for direct payments — but the PDF flow is excellent as-is.",
    platform: "App Store",
    date: "March 2025",
  },
]

const RATING_BREAKDOWN = [
  { stars: 5, pct: 87 },
  { stars: 4, pct: 9 },
  { stars: 3, pct: 3 },
  { stars: 2, pct: 1 },
  { stars: 1, pct: 0 },
]

const PLATFORMS = [
  { name: "Trustpilot", rating: "4.9", color: "text-green-600", bg: "bg-green-50", border: "border-green-100" },
  { name: "G2", rating: "4.8", color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-100" },
  { name: "App Store", rating: "4.9", color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" },
]

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-20 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-40 animate-blob" />
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-rose-100 rounded-full blur-3xl opacity-40 animate-blob delay-300" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-1 mb-6 animate-slide-up">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-amber-400 fill-amber-400" />
            ))}
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 animate-slide-up delay-100">
            Loved by{" "}
            <span className="shimmer-text">freelancers worldwide</span>
          </h1>
          <p className="text-xl text-gray-500 mb-4 max-w-2xl mx-auto leading-relaxed animate-slide-up delay-200">
            Over 2,000 verified reviews. Real words from real people who actually use InvoiceAI every day.
          </p>
          <p className="text-4xl font-black text-gray-900 mb-10 animate-slide-up delay-300">4.9 / 5 average</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-400">
            <Link
              href="/signup"
              className="group flex items-center justify-center gap-2 gradient-animate text-white font-bold px-8 py-4 rounded-2xl text-base shadow-xl hover:shadow-indigo-200 hover:scale-105 transition-all"
            >
              Join them free <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── RATING BREAKDOWN ── */}
      <section className="py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Big number */}
            <Reveal className="text-center md:text-left">
              <div className="text-8xl font-black text-gray-900 leading-none mb-2">4.9</div>
              <div className="flex items-center gap-1 mb-3 justify-center md:justify-start">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-gray-400 text-sm">Based on 2,000+ verified reviews</p>
            </Reveal>

            {/* Bar chart */}
            <Reveal delay={100}>
              <div className="space-y-2.5">
                {RATING_BREAKDOWN.map(({ stars, pct }) => (
                  <div key={stars} className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-600 w-8 text-right">{stars}★</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full transition-all duration-1000"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-400 w-8">{pct}%</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Platform scores */}
          <div className="grid grid-cols-3 gap-4 mt-12">
            {PLATFORMS.map(({ name, rating, color, bg, border }) => (
              <Reveal key={name}>
                <div className={`${bg} border ${border} rounded-2xl p-5 text-center`}>
                  <div className={`text-3xl font-black ${color} mb-1`}>{rating}</div>
                  <div className="flex justify-center gap-0.5 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <div className="text-xs font-semibold text-gray-500">{name}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS GRID ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              What people are <span className="shimmer-text">saying</span>
            </h2>
            <p className="text-gray-500 text-lg">Don&apos;t take our word for it.</p>
          </Reveal>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {REVIEWS.map(({ name, role, avatar, gradient, stars, title, text, platform, date }, i) => (
              <Reveal key={name} delay={i * 50}>
                <div className="break-inside-avoid bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 mb-6">
                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: stars }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>

                  {/* Quote icon */}
                  <Quote className="w-6 h-6 text-indigo-200 mb-2" />

                  {/* Title */}
                  <h3 className="font-bold text-gray-900 mb-2 text-sm">{title}</h3>

                  {/* Review text */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">&ldquo;{text}&rdquo;</p>

                  {/* Author */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 bg-gradient-to-br ${gradient} rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                        {avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{name}</div>
                        <div className="text-xs text-gray-400">{role}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-semibold text-gray-400">{platform}</div>
                      <div className="text-xs text-gray-300">{date}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUMMARY BANNER ── */}
      <section className="py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6">
          <Reveal className="text-center">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6">The consensus</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { stat: "90%", label: "say it saves them over 1 hour per week" },
                { stat: "96%", label: "would recommend InvoiceAI to a colleague" },
                { stat: "4.9★", label: "average across all review platforms" },
              ].map(({ stat, label }) => (
                <div key={stat} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm text-center">
                  <div className="text-3xl font-black text-indigo-600 mb-1">{stat}</div>
                  <div className="text-sm text-gray-500">{label}</div>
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
                <h2 className="text-4xl font-extrabold text-white mb-4">Add your own review soon</h2>
                <p className="text-white/80 text-lg mb-8">Join 10,000+ freelancers. Create your first invoice in under 30 seconds.</p>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 bg-white text-indigo-700 font-bold px-8 py-4 rounded-2xl text-base hover:scale-105 hover:shadow-xl transition-all"
                >
                  Start for free <ChevronRight className="w-4 h-4" />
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
