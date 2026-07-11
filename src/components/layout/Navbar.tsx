"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Zap, ArrowRight, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/features", label: "Features" },
  { href: "/why-us", label: "Why Us" },
  { href: "/reviews", label: "Reviews" },
]

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-3">
      <nav
        className={cn(
          "max-w-5xl mx-auto rounded-2xl transition-all duration-300 border",
          scrolled || open
            ? "glass border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
            : "border-transparent"
        )}
      >
        <div className="px-5 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center transition-shadow group-hover:glow-accent">
              <Zap className="w-3.5 h-3.5 text-white" fill="currentColor" />
            </div>
            <span className="font-semibold text-[15px] tracking-tight text-white">
              InvoiceAI
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "px-3.5 py-1.5 rounded-lg text-sm transition-colors",
                  pathname === href
                    ? "text-white bg-white/[0.06]"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                )}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/login"
              className="px-3.5 py-1.5 rounded-lg text-sm text-zinc-400 hover:text-white transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="group inline-flex items-center gap-1.5 bg-white text-zinc-950 text-sm font-medium pl-4 pr-3 py-1.5 rounded-lg hover:bg-zinc-200 transition-colors"
            >
              Get started
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 -mr-2 text-zinc-400 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden overflow-hidden"
            >
              <div className="px-5 pb-4 pt-1 flex flex-col gap-1 border-t border-white/[0.06]">
                {navLinks.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "px-3 py-2.5 rounded-lg text-sm transition-colors",
                      pathname === href
                        ? "text-white bg-white/[0.06]"
                        : "text-zinc-400 hover:text-white"
                    )}
                  >
                    {label}
                  </Link>
                ))}
                <div className="h-px bg-white/[0.06] my-2" />
                <Link href="/login" className="px-3 py-2.5 rounded-lg text-sm text-zinc-400 hover:text-white transition-colors">
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className="flex items-center justify-center gap-1.5 bg-white text-zinc-950 text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-zinc-200 transition-colors mt-1"
                >
                  Get started <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
