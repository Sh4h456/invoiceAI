"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight } from "lucide-react"

const EASE = [0.22, 1, 0.36, 1] as const

/** Shared hero for marketing subpages — spotlight backdrop, eyebrow, title, sub, CTA. */
export default function PageHero({
  eyebrow,
  title,
  sub,
  cta = "Start for free",
  ctaHref = "/signup",
}: {
  eyebrow: React.ReactNode
  title: React.ReactNode
  sub: string
  cta?: string | null
  ctaHref?: string
}) {
  const reduce = useReducedMotion()
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE },
  })

  return (
    <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-24">
      <div className="absolute inset-0 bg-spotlight pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-[480px] bg-linegrid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)] pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.div {...rise(0)} className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8 text-xs text-zinc-300">
          {eyebrow}
        </motion.div>

        <motion.h1
          {...rise(0.08)}
          className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-white mb-6"
        >
          {title}
        </motion.h1>

        <motion.p {...rise(0.16)} className="text-lg sm:text-xl text-zinc-400 leading-relaxed max-w-xl mx-auto">
          {sub}
        </motion.p>

        {cta && (
          <motion.div {...rise(0.24)} className="mt-9">
            <Link
              href={ctaHref}
              className="group inline-flex items-center justify-center gap-2 bg-white text-zinc-950 font-medium px-7 py-3 rounded-xl hover:bg-zinc-200 transition-colors"
            >
              {cta}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  )
}
