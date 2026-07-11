"use client"

import { Suspense, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Zap, Loader2, ArrowLeft, CheckCircle2 } from "lucide-react"
import { toast } from "sonner"

function ConfirmedBanner() {
  const searchParams = useSearchParams()
  if (searchParams.get("confirmed") !== "true") return null
  return (
    <div className="flex items-center gap-2 rounded-xl bg-emerald-400/10 border border-emerald-400/20 px-4 py-3 text-sm text-emerald-300 mb-5">
      <CheckCircle2 className="w-4 h-4 shrink-0" />
      Email confirmed! You can now sign in.
    </div>
  )
}

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      toast.error(error.message)
      setLoading(false)
      return
    }

    router.push("/dashboard")
    router.refresh()
  }

  return (
    <div className="glass rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.55)] p-8">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center gap-2.5 mb-6">
          <div className="w-9 h-9 rounded-xl bg-brand-500 glow-accent flex items-center justify-center">
            <Zap className="w-4.5 h-4.5 text-white" fill="currentColor" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-white">InvoiceAI</span>
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-white mb-1.5">Welcome back</h1>
        <p className="text-sm text-zinc-500">Sign in to your account</p>
      </div>

      <Suspense fallback={null}>
        <ConfirmedBanner />
      </Suspense>

      <form onSubmit={handleLogin} className="space-y-4">
        <div className="space-y-1.5">
          <Label className="text-zinc-300 font-medium">Email</Label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            required
            className="h-11 rounded-xl bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-brand-500/60 focus-visible:ring-offset-0 focus-visible:border-brand-500/50"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-zinc-300 font-medium">Password</Label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            className="h-11 rounded-xl bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-brand-500/60 focus-visible:ring-offset-0 focus-visible:border-brand-500/50"
          />
        </div>
        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11 rounded-xl bg-white text-zinc-950 font-medium hover:bg-zinc-200 transition-colors mt-2"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
          Sign in
        </Button>
      </form>

      <p className="text-center text-sm text-zinc-500 mt-6">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-brand-300 hover:text-brand-400 font-medium transition-colors">
          Sign up free
        </Link>
      </p>
    </div>
  )
}
