"use client"

import { useState } from "react"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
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
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 rounded-xl p-6">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-5 h-5 text-indigo-600" />
        <h2 className="font-semibold text-gray-900">Generate with AI</h2>
      </div>
      <p className="text-sm text-gray-500 mb-4">
        Describe the work in plain English and AI will build your invoice.
      </p>

      <Textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="e.g. Worked 8 hours at $75/hour for John Smith, net 30"
        className="min-h-[80px] bg-white border-indigo-200 focus:border-indigo-400 resize-none"
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleGenerate()
        }}
      />

      <div className="flex items-center justify-between mt-3">
        <div className="flex gap-2 flex-wrap">
          {EXAMPLES.slice(0, 2).map((ex) => (
            <button
              key={ex}
              onClick={() => setPrompt(ex)}
              className="text-xs text-indigo-600 hover:text-indigo-800 underline underline-offset-2"
            >
              Try example
            </button>
          ))}
        </div>
        <Button
          onClick={handleGenerate}
          disabled={loading || !prompt.trim()}
          className="bg-indigo-600 hover:bg-indigo-700"
        >
          {loading ? (
            <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Generating…</>
          ) : (
            <><Sparkles className="w-4 h-4 mr-2" />Generate Invoice</>
          )}
        </Button>
      </div>

      <p className="text-xs text-gray-400 mt-2">Tip: Press Ctrl+Enter to generate</p>
    </div>
  )
}
