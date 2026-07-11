"use client"

import { useState } from "react"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, Loader2 } from "lucide-react"
import { ParsedInvoice } from "@/types/invoice.types"
import { toast } from "sonner"

interface Props {
  onParsed: (data: ParsedInvoice) => void
}

const EXAMPLES = [
  "Worked 8 hours at $75/hour for John Smith",
  "5 days consulting at $500/day for Acme Corp, net 30",
  "3 logo designs at $200 each for Sarah + $50 materials",
  "40 hours web development at $95/hr for TechStartup Inc",
]

export function AiPromptInput({ onParsed }: Props) {
  const [prompt, setPrompt] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleGenerate() {
    if (!prompt.trim()) {
      toast.error("Please enter a description")
      return
    }

    setLoading(true)
    try {
      const res = await fetch("/api/ai/parse-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      })

      const data = await res.json()

      if (!res.ok) {
        toast.error(data.error ?? "Failed to generate invoice")
        return
      }

      onParsed(data)
      toast.success("Invoice generated! Review and save below.")
    } catch {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative rounded-2xl border-beam">
      <div className="rounded-2xl border border-brand-500/25 bg-brand-500/[0.06] p-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <h2 className="font-medium text-white text-sm">Generate with AI</h2>
        </div>
        <p className="text-sm text-zinc-500 mb-4">
          Describe the work in plain English and AI will build your invoice.
        </p>

        <Textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. Worked 8 hours at $75/hour for John Smith, net 30"
          className="min-h-[80px] resize-none rounded-xl bg-background/60 border-white/10 text-white placeholder:text-zinc-600 font-mono text-sm focus-visible:ring-brand-500/60 focus-visible:ring-offset-0 focus-visible:border-brand-500/50"
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleGenerate()
          }}
        />

        <div className="flex items-center justify-between gap-3 mt-4 flex-wrap">
          <div className="flex gap-2 flex-wrap">
            {EXAMPLES.slice(0, 2).map((ex) => (
              <button
                key={ex}
                onClick={() => setPrompt(ex)}
                className="text-xs text-zinc-500 hover:text-brand-300 rounded-lg border border-white/[0.08] hover:border-brand-500/30 px-2.5 py-1 transition-colors max-w-[220px] truncate"
                title={ex}
              >
                {ex}
              </button>
            ))}
          </div>
          <button
            onClick={handleGenerate}
            disabled={loading || !prompt.trim()}
            className="inline-flex items-center gap-2 bg-white text-zinc-950 text-sm font-medium px-4 py-2 rounded-xl hover:bg-zinc-200 transition-colors disabled:opacity-40 disabled:pointer-events-none"
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 animate-spin" />Generating…</>
            ) : (
              <><Sparkles className="w-4 h-4" />Generate Invoice</>
            )}
          </button>
        </div>

        <p className="text-xs text-zinc-600 mt-3">Tip: Press Ctrl+Enter to generate</p>
      </div>
    </div>
  )
}
