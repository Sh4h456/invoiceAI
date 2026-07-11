"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Download, Trash2, CheckCircle, Send, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { Invoice } from "@/types/invoice.types"

export function InvoiceActions({ invoice }: { invoice: Invoice }) {
  const router = useRouter()
  const [loading, setLoading] = useState<string | null>(null)

  async function updateStatus(status: string) {
    setLoading(status)
    const res = await fetch(`/api/invoices/${invoice.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...invoice,
        status,
        paid_at: status === "paid" ? new Date().toISOString() : invoice.paid_at,
        items: invoice.items ?? invoice.invoice_items ?? [],
      }),
    })
    if (res.ok) {
      toast.success(`Invoice marked as ${status}`)
      router.refresh()
    } else {
      toast.error("Failed to update status")
    }
    setLoading(null)
  }

  async function downloadPdf() {
    setLoading("pdf")
    try {
      const res = await fetch(`/api/invoices/${invoice.id}/pdf`)
      if (!res.ok) {
        toast.error("Failed to generate PDF")
        return
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${invoice.invoice_number}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      toast.error("PDF generation failed")
    }
    setLoading(null)
  }

  async function deleteInvoice() {
    if (!confirm("Cancel this invoice?")) return
    setLoading("delete")
    const res = await fetch(`/api/invoices/${invoice.id}`, { method: "DELETE" })
    if (res.ok) {
      toast.success("Invoice cancelled")
      router.push("/invoices")
    } else {
      toast.error("Failed to cancel invoice")
    }
    setLoading(null)
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {invoice.status === "draft" && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => updateStatus("sent")}
          disabled={loading !== null}
        >
          {loading === "sent" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 mr-1" />}
          Mark Sent
        </Button>
      )}
      {invoice.status === "sent" && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => updateStatus("paid")}
          disabled={loading !== null}
          className="text-emerald-300 border-emerald-400/25 hover:bg-emerald-400/10 hover:text-emerald-200"
        >
          {loading === "paid" ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4 mr-1" />}
          Mark Paid
        </Button>
      )}
      <Button
        variant="outline"
        size="sm"
        onClick={downloadPdf}
        disabled={loading !== null}
      >
        {loading === "pdf" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4 mr-1" />}
        PDF
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={deleteInvoice}
        disabled={loading !== null}
        className="text-red-400 border-red-400/25 hover:bg-red-400/10 hover:text-red-300"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  )
}
