"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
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
  if (passed === 1) return { level: 1, label: "Weak",   color: "bg-red-500"    }
  if (passed === 2) return { level: 2, label: "Fair",   color: "bg-amber-500"  }
  if (passed === 3) return { level: 3, label: "Good",   color: "bg-blue-500"   }
  return              { level: 4, label: "Strong", color: "bg-emerald-500" }
}

/* ── reusable field wrapper ── */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-gray-700 font-medium text-sm">{label}</Label>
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
      <Card className="w-full bg-white border-gray-200 shadow-xl overflow-hidden">
        <div className="h-1.5 w-full gradient-animate" />
        <CardContent className="pt-10 pb-10 px-8 text-center">
          <div className="relative inline-flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-emerald-500" strokeWidth={2.5} />
              </div>
            </div>
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500" />
            </span>
          </div>

          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Check your inbox</h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            We sent a confirmation link to
          </p>
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 font-semibold text-sm px-4 py-2 rounded-full mb-8">
            <Mail className="w-4 h-4 flex-shrink-0" />
            {email}
          </div>

          <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5 mb-8 text-left space-y-3">
            {[
              { icon: Inbox,       text: "Open the email from InvoiceAI" },
              { icon: CheckCircle, text: "Click the confirmation link" },
              { icon: Zap,         text: "You're in — start invoicing instantly" },
            ].map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-7 h-7 bg-white border border-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Icon className="w-3.5 h-3.5 text-indigo-500" />
                </div>
                <span className="text-sm text-gray-600">{text}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-400 flex items-center justify-center gap-1.5">
            <RefreshCw className="w-3 h-3" />
            Didn&apos;t get it? Check your spam or{" "}
            <button onClick={() => setDone(false)} className="text-indigo-600 hover:underline font-medium">
              try again
            </button>
          </p>
        </CardContent>
      </Card>
    )
  }

  /* ── signup form ── */
  return (
    <Card className="w-full bg-white border-gray-200 shadow-xl overflow-hidden">
      <div className="h-1.5 w-full gradient-animate" />

      <CardHeader className="text-center pb-2 pt-7 px-8">
        <div className="flex items-start mb-3">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
        </div>
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-10 h-10 gradient-animate rounded-xl flex items-center justify-center shadow-md">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900">InvoiceAI</span>
        </div>
        <CardTitle className="text-2xl font-extrabold text-gray-900">Create your account</CardTitle>
        <CardDescription className="text-gray-500 mt-1">
          Start generating invoices in seconds · Free forever
        </CardDescription>
      </CardHeader>

      <CardContent className="px-8 pb-8 pt-4">
        <form onSubmit={handleSignup} className="space-y-4">

          {/* Name row */}
          <div className="grid grid-cols-2 gap-3">
            <Field label="First Name">
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="John"
                  required
                  className="pl-9 bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500"
                />
              </div>
            </Field>
            <Field label="Last Name">
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Doe"
                  required
                  className="pl-9 bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500"
                />
              </div>
            </Field>
          </div>

          {/* Email */}
          <Field label="Email Address">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
                className="pl-9 bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500"
              />
            </div>
          </Field>

          {/* Password */}
          <Field label="Password">
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
                required
                className="pl-9 pr-10 bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Strength bar */}
            {password.length > 0 && (
              <div className="mt-2 space-y-2">
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                        i <= strength.level ? strength.color : "bg-gray-200"
                      }`}
                    />
                  ))}
                  {strength.label && (
                    <span className={`text-xs font-semibold ml-1 ${
                      strength.level === 4 ? "text-emerald-600" :
                      strength.level === 3 ? "text-blue-600" :
                      strength.level === 2 ? "text-amber-600" : "text-red-600"
                    }`}>
                      {strength.label}
                    </span>
                  )}
                </div>

                {/* Rules checklist */}
                <div className="bg-gray-50 rounded-xl border border-gray-100 p-3 grid grid-cols-2 gap-1.5">
                  {RULES.map((rule, i) => (
                    <div key={rule.id} className="flex items-center gap-1.5">
                      <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                        rulesMet[i] ? "bg-emerald-500" : "bg-gray-200"
                      }`}>
                        {rulesMet[i] && (
                          <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-xs transition-colors ${rulesMet[i] ? "text-emerald-700" : "text-gray-400"}`}>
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
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type={showConf ? "text" : "password"}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Re-enter your password"
                required
                className={`pl-9 pr-10 bg-white text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 transition-colors ${
                  confirm.length > 0
                    ? passMatch
                      ? "border-emerald-400 focus:border-emerald-500"
                      : "border-red-400 focus:border-red-500"
                    : "border-gray-300"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConf((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showConf ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {confirm.length > 0 && (
              <p className={`text-xs mt-1 font-medium ${passMatch ? "text-emerald-600" : "text-red-500"}`}>
                {passMatch ? "✓ Passwords match" : "✗ Passwords do not match"}
              </p>
            )}
          </Field>

          <Button
            type="submit"
            disabled={loading || !allRules || !passMatch}
            className="w-full gradient-animate text-white font-semibold h-11 shadow-md hover:opacity-90 transition-opacity rounded-xl mt-2 disabled:opacity-50"
          >
            {loading
              ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Creating account…</>
              : "Create Free Account"
            }
          </Button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-5">
          Already have an account?{" "}
          <Link href="/login" className="text-indigo-600 hover:text-indigo-700 font-semibold">
            Sign in
          </Link>
        </p>
      </CardContent>
    </Card>
  )
}
