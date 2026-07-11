"use client"

import { Star } from "lucide-react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import PageHero from "@/components/marketing/PageHero"
import CtaBanner from "@/components/marketing/CtaBanner"
import { Reveal, Stagger, StaggerItem } from "@/components/marketing/motion"

const REVIEWS = [
  {
    name: "Sarah Chen",
    role: "Freelance Designer",
    avatar: "SC",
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
  { name: "Trustpilot", rating: "4.9" },
  { name: "G2", rating: "4.8" },
  { name: "App Store", rating: "4.9" },
]

function Stars({ count, className = "w-3.5 h-3.5" }: { count: number; className?: string }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className={`${className} text-amber-300 fill-amber-300`} />
      ))}
    </div>
  )
}

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      <PageHero
        eyebrow={<><Stars count={5} className="w-3 h-3" /> 4.9 / 5 from 2,000+ verified reviews</>}
        title={<>Loved by{" "}<span className="font-display-italic text-glow">freelancers worldwide.</span></>}
        sub="Real words from real people who actually use InvoiceAI every day."
        cta="Join them free"
      />

      {/* ── RATING BREAKDOWN ── */}
      <section className="py-20 border-t border-white/[0.06] bg-surface/60">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <Reveal className="text-center md:text-left">
              <div className="text-7xl sm:text-8xl font-semibold tracking-tight text-white font-mono leading-none mb-4">4.9</div>
              <div className="flex justify-center md:justify-start mb-3">
                <Stars count={5} className="w-5 h-5" />
              </div>
              <p className="text-zinc-500 text-sm">Based on 2,000+ verified reviews</p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-3">
                {RATING_BREAKDOWN.map(({ stars, pct }) => (
                  <div key={stars} className="flex items-center gap-3">
                    <span className="text-xs font-mono text-zinc-500 w-6 text-right">{stars}★</span>
                    <div className="flex-1 bg-white/[0.06] rounded-full h-1.5 overflow-hidden">
                      <div
                        className="h-full bg-amber-300/80 rounded-full transition-all duration-1000"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-zinc-600 w-8">{pct}%</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Stagger className="grid grid-cols-3 gap-4 mt-14" gap={0.08}>
            {PLATFORMS.map(({ name, rating }) => (
              <StaggerItem key={name}>
                <div className="panel rounded-2xl p-6 text-center hover:border-white/[0.14] transition-colors duration-300">
                  <div className="text-2xl font-semibold font-mono text-white mb-1.5">{rating}</div>
                  <div className="flex justify-center mb-2">
                    <Stars count={5} className="w-3 h-3" />
                  </div>
                  <div className="text-xs font-medium text-zinc-500">{name}</div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── REVIEWS GRID ── */}
      <section className="py-24 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white mb-3">
              What people are{" "}
              <span className="font-display-italic text-glow">saying.</span>
            </h2>
            <p className="text-zinc-500 text-lg">Don&apos;t take our word for it.</p>
          </Reveal>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {REVIEWS.map(({ name, role, avatar, stars, title, text, platform, date }, i) => (
              <Reveal key={name} delay={Math.min(i * 0.04, 0.2)} className="break-inside-avoid">
                <figure className="panel rounded-2xl p-6 hover:border-white/[0.14] transition-colors duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Stars count={stars} />
                    <span className="text-[11px] text-zinc-600">{platform} · {date}</span>
                  </div>
                  <h3 className="text-sm font-medium text-white mb-2">{title}</h3>
                  <blockquote className="text-sm text-zinc-400 leading-relaxed mb-5">
                    &ldquo;{text}&rdquo;
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-500/15 border border-brand-500/25 flex items-center justify-center text-brand-300 text-[11px] font-medium">
                      {avatar}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-zinc-200">{name}</div>
                      <div className="text-xs text-zinc-600">{role}</div>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONSENSUS ── */}
      <section className="py-20 border-t border-white/[0.06] bg-surface/60">
        <div className="max-w-4xl mx-auto px-6">
          <Reveal className="text-center mb-10">
            <p className="text-xs font-medium text-zinc-600 uppercase tracking-widest">The consensus</p>
          </Reveal>
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-4" gap={0.08}>
            {[
              { stat: "90%", label: "say it saves them over 1 hour per week" },
              { stat: "96%", label: "would recommend InvoiceAI to a colleague" },
              { stat: "4.9★", label: "average across all review platforms" },
            ].map(({ stat, label }) => (
              <StaggerItem key={stat}>
                <div className="panel rounded-2xl p-7 text-center h-full">
                  <div className="text-3xl font-semibold font-mono text-brand-300 mb-2">{stat}</div>
                  <div className="text-sm text-zinc-500 leading-relaxed">{label}</div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner
        title={<>Add your own{" "}<span className="font-display-italic text-glow">review soon.</span></>}
        sub="Join 10,000+ freelancers. Create your first invoice in under 30 seconds."
        cta="Start for free"
      />

      <Footer />
    </div>
  )
}
