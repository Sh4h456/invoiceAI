"use client"

import { useState } from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Zap, Loader2, CheckCircle, ArrowLeft, Mail, RefreshCw, Inbox } from "lucide-react"
import { toast } from "sonner"

export default function SignupPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters")
      return
    }
    setLoading(true)

    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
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

  if (done) {
    return (
      <Card className="w-full bg-white border-gray-200 shadow-xl overflow-hidden">
        {/* Top accent bar */}
        <div className="h-1.5 w-full gradient-animate" />

        <CardContent className="pt-10 pb-10 px-8 text-center">
          {/* Animated icon */}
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

          {/* Heading */}
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Check your inbox</h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            We sent a confirmation link to
          </p>

          {/* Email pill */}
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 font-semibold text-sm px-4 py-2 rounded-full mb-8">
            <Mail className="w-4 h-4 flex-shrink-0" />
            {email}
          </div>

          {/* Steps */}
          <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5 mb-8 text-left space-y-3">
            {[
              { icon: Inbox, text: "Open the email from InvoiceAI" },
              { icon: CheckCircle, text: "Click the confirmation link" },
              { icon: Zap, text: "You're in — start invoicing instantly" },
            ].map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-7 h-7 bg-white border border-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Icon className="w-3.5 h-3.5 text-indigo-500" />
                </div>
                <span className="text-sm text-gray-600">{text}</span>
              </div>
            ))}
          </div>

          {/* Resend hint */}
          <p className="text-xs text-gray-400 flex items-center justify-center gap-1.5">
            <RefreshCw className="w-3 h-3" />
            Didn&apos;t get it? Check your spam folder or{" "}
            <button
              onClick={() => setDone(false)}
              className="text-indigo-600 hover:underline font-medium"
            >
              try again
            </button>
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full bg-white border-gray-200 shadow-xl">
      <CardHeader className="text-center pb-2">
        <div className="flex items-start mb-2">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
        </div>
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900">InvoiceAI</span>
        </div>
        <CardTitle className="text-2xl text-gray-900">Create your account</CardTitle>
        <CardDescription className="text-gray-500">Start generating invoices in seconds · Free forever</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSignup} className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-gray-700 font-medium">Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-gray-700 font-medium">Password</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 6 characters"
              required
              minLength={6}
              className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500"
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold h-11 shadow-md"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            Create Free Account
          </Button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <Link href="/login" className="text-indigo-600 hover:text-indigo-700 font-semibold">
            Sign in
          </Link>
        </p>
      </CardContent>
    </Card>
  )
}
