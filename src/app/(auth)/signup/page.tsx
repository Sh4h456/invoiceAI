"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Zap, Loader2, CheckCircle, ArrowLeft, Mail, RefreshCw,
  Inbox, Eye, EyeOff, User, Lock,
} from "lucide-react"
import { toast } from "sonner"

/* ── password rules ── */
const RULES = [
  { id: "length",    label: "At least 8 characters",          test: (p: string) => p.length >= 8 },
  { id: "upper",     label: "One uppercase letter (A–Z)",      test: (p: string) => /[A-Z]/.test(p) },
  { id: "number",    label: "One number (0–9)",                test: (p: string) => /[0-9]/.test(p) },
  { id: "special",   label: "One special character (!@#$…)",   test: (p: string) => /[^A-Za-z0-9]/.test(p) },
]

function getStrength(password: string) {
  const passed = RULES.filter((r) => r.test(password)).length
  if (passed === 0) return { level: 0, label: "", color: "" }
  if (passed === 1) return { level: 1, label: "Weak",   color: "bg-red-400"     }
  if (passed === 2) return { level: 2, label: "Fair",   color: "bg-amber-400"   }
  if (passed === 3) return { level: 3, label: "Good",   color: "bg-blue-400"    }
  return              { level: 4, label: "Strong", color: "bg-emerald-400" }
}

const inputClass =
  "h-11 rounded-xl bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-brand-500/60 focus-visible:ring-offset-0 focus-visible:border-brand-500/50"

/* ── reusable field wrapper ── */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-zinc-300 font-medium text-sm">{label}</Label>
      {children}
    </div>
  )
}

export default function SignupPage() {
  const [firstName, setFirstName]       = useState("")
  const [lastName,  setLastName]        = useState("")
  const [email,     setEmail]           = useState("")
  const [password,  setPassword]        = useState("")
  const [confirm,   setConfirm]         = useState("")
  const [showPass,  setShowPass]        = useState(false)
  const [showConf,  setShowConf]        = useState(false)
  const [loading,   setLoading]         = useState(false)
  const [done,      setDone]            = useState(false)

  const strength  = useMemo(() => getStrength(password), [password])
  const rulesMet  = useMemo(() => RULES.map((r) => r.test(password)), [password])
  const allRules  = rulesMet.every(Boolean)
  const passMatch = confirm.length > 0 && password === confirm

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!allRules) {
      toast.error("Password doesn't meet all requirements")
      return
    }
    if (password !== confirm) {
      toast.error("Passwords do not match")
      return
    }

    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName.trim(),
          last_name:  lastName.trim(),
          full_name:  `${firstName.trim()} ${lastName.trim()}`,
        },
        emailRedirectTo: `${window.location.origin}/api/auth/callback`,
      },
    })

    if (error) {
      toast.error(error.message)
      setLoading(false)
      return
    }

    setDone(true)
  }

  /* ── success screen ── */
  if (done) {
    return (
      <div className="glass rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.55)] p-8 sm:p-10 text-center">
        <div className="relative inline-flex items-center justify-center mb-7">
          <div className="w-18 h-18 rounded-full bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center p-5">
            <CheckCircle className="w-9 h-9 text-emerald-400" strokeWidth={2} />
          </div>
          <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400" />
          </span>
        </div>

        <h2 className="text-2xl font-semibold tracking-tight text-white mb-2">Check your inbox</h2>
        <p className="text-zinc-500 text-sm leading-relaxed mb-5">
          We sent a confirmation link to
        </p>
        <div className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 border border-brand-500/25 text-brand-300 font-medium text-sm px-4 py-2 mb-8">
          <Mail className="w-4 h-4 flex-shrink-0" />
          {email}
        </div>

        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 mb-8 text-left space-y-3.5">
          {[
            { icon: Inbox,       text: "Open the email from InvoiceAI" },
            { icon: CheckCircle, text: "Click the confirmation link" },
            { icon: Zap,         text: "You're in — start invoicing instantly" },
          ].map(({ icon: Icon, text }, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center flex-shrink-0">
                <Icon className="w-3.5 h-3.5 text-brand-400" />
              </div>
              <span className="text-sm text-zinc-400">{text}</span>
            </div>
          ))}
        </div>

        <p className="text-xs text-zinc-600 flex items-center justify-center gap-1.5">
          <RefreshCw className="w-3 h-3" />
          Didn&apos;t get it? Check your spam or{" "}
          <button onClick={() => setDone(false)} className="text-brand-300 hover:text-brand-400 font-medium transition-colors">
            try again
          </button>
        </p>
      </div>
    )
  }

  /* ── signup form ── */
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
        <h1 className="text-2xl font-semibold tracking-tight text-white mb-1.5">Create your account</h1>
        <p className="text-sm text-zinc-500">Start generating invoices in seconds · Free forever</p>
      </div>

      <form onSubmit={handleSignup} className="space-y-4">

        {/* Name row */}
        <div className="grid grid-cols-2 gap-3">
          <Field label="First Name">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
              <Input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="John"
                required
                className={`pl-9 ${inputClass}`}
              />
            </div>
          </Field>
          <Field label="Last Name">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
              <Input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Doe"
                required
                className={`pl-9 ${inputClass}`}
              />
            </div>
          </Field>
        </div>

        {/* Email */}
        <Field label="Email Address">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              className={`pl-9 ${inputClass}`}
            />
          </div>
        </Field>

        {/* Password */}
        <Field label="Password">
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
            <Input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a strong password"
              required
              className={`pl-9 pr-10 ${inputClass}`}
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-300 transition-colors"
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Strength bar */}
          {password.length > 0 && (
            <div className="mt-2.5 space-y-2.5">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                      i <= strength.level ? strength.color : "bg-white/[0.08]"
                    }`}
                  />
                ))}
                {strength.label && (
                  <span className={`text-xs font-medium ml-1.5 ${
                    strength.level === 4 ? "text-emerald-400" :
                    strength.level === 3 ? "text-blue-400" :
                    strength.level === 2 ? "text-amber-400" : "text-red-400"
                  }`}>
                    {strength.label}
                  </span>
                )}
              </div>

              {/* Rules checklist */}
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 grid grid-cols-2 gap-2">
                {RULES.map((rule, i) => (
                  <div key={rule.id} className="flex items-center gap-1.5">
                    <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                      rulesMet[i] ? "bg-emerald-400" : "bg-white/[0.08]"
                    }`}>
                      {rulesMet[i] && (
                        <svg className="w-2 h-2 text-zinc-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-xs transition-colors ${rulesMet[i] ? "text-emerald-300" : "text-zinc-600"}`}>
                      {rule.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Field>

        {/* Confirm Password */}
        <Field label="Confirm Password">
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
            <Input
              type={showConf ? "text" : "password"}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Re-enter your password"
              required
              className={`pl-9 pr-10 ${inputClass} ${
                confirm.length > 0
                  ? passMatch
                    ? "border-emerald-400/50 focus-visible:border-emerald-400/60"
                    : "border-red-400/50 focus-visible:border-red-400/60"
                  : ""
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConf((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-300 transition-colors"
            >
              {showConf ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {confirm.length > 0 && (
            <p className={`text-xs mt-1.5 font-medium ${passMatch ? "text-emerald-400" : "text-red-400"}`}>
              {passMatch ? "✓ Passwords match" : "✗ Passwords do not match"}
            </p>
          )}
        </Field>

        <Button
          type="submit"
          disabled={loading || !allRules || !passMatch}
          className="w-full h-11 rounded-xl bg-white text-zinc-950 font-medium hover:bg-zinc-200 transition-colors mt-2 disabled:opacity-40"
        >
          {loading
            ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Creating account…</>
            : "Create free account"
          }
        </Button>
      </form>

      <p className="text-center text-sm text-zinc-500 mt-6">
        Already have an account?{" "}
        <Link href="/login" className="text-brand-300 hover:text-brand-400 font-medium transition-colors">
          Sign in
        </Link>
      </p>
    </div>
  )
}
