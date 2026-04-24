"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Zap, ArrowRight } from "lucide-react"

export default function Navbar() {
  const pathname = usePathname()

  const navLinks = [
    { href: "/features", label: "Features" },
    { href: "/why-us", label: "Why Us" },
    { href: "/reviews", label: "Reviews" },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 gradient-animate rounded-lg flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg text-gray-900">InvoiceAI</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-500">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`transition-colors hover:text-gray-900 ${
                pathname === href ? "text-indigo-600 font-semibold" : ""
              }`}
            >
              {label}
            </Link>
          ))}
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
  )
}
