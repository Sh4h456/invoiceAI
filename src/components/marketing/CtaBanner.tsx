"use client"

import Link from "next/link"
import { ArrowRight, Zap } from "lucide-react"
import { Reveal } from "@/components/marketing/motion"

/** Closing CTA panel shared by marketing subpages. */
export default function CtaBanner({
  title,
  sub,
  cta = "Create your free account",
}: {
  title: React.ReactNode
  sub: string
  cta?: string
}) {
  return (
    <section className="py-24 sm:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] px-8 py-16 sm:py-18 text-center">
            <div className="absolute inset-0 bg-spotlight" />
            <div className="absolute inset-0 bg-dotgrid [mask-image:radial-gradient(ellipse_60%_70%_at_50%_30%,black,transparent)]" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-7">
                <Zap className="w-3.5 h-3.5 text-brand-400" fill="currentColor" />
                <span className="text-xs text-zinc-300">Free forever · No credit card</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white mb-4 leading-tight">
                {title}
              </h2>
              <p className="text-zinc-400 text-lg mb-9 max-w-md mx-auto">{sub}</p>
              <Link
                href="/signup"
                className="group inline-flex items-center gap-2 bg-white text-zinc-950 font-medium px-8 py-3.5 rounded-xl hover:bg-zinc-200 transition-colors"
              >
                {cta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
