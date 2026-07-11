import Link from "next/link"
import { Zap } from "lucide-react"

const columns = [
  {
    heading: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/why-us", label: "Why Us" },
      { href: "/reviews", label: "Reviews" },
    ],
  },
  {
    heading: "Account",
    links: [
      { href: "/login", label: "Sign in" },
      { href: "/signup", label: "Create account" },
      { href: "/dashboard", label: "Dashboard" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { href: "/features", label: "How it works" },
      { href: "/signup", label: "Pricing — free" },
      { href: "/reviews", label: "Customer stories" },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-surface">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white" fill="currentColor" />
              </div>
              <span className="font-semibold text-[15px] tracking-tight text-white">InvoiceAI</span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
              Describe your work in plain English. Get a professional,
              client-ready PDF invoice in seconds.
            </p>
          </div>

          {columns.map(({ heading, links }) => (
            <div key={heading}>
              <h4 className="text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-4">
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ href, label }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-zinc-500 hover:text-white transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} InvoiceAI. All rights reserved.
          </p>
          <p className="text-xs text-zinc-600">
            Built for freelancers who value their time.
          </p>
        </div>
      </div>
    </footer>
  )
}
