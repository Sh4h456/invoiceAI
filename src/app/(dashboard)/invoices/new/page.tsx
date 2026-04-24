"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm, FormProvider } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { AiPromptInput } from "@/components/invoice/AiPromptInput"
import { InvoiceLineItems } from "@/components/invoice/InvoiceLineItems"
import { InvoiceFormSchema, InvoiceFormValues } from "@/lib/validations/invoice.schema"
import { ParsedInvoice } from "@/types/invoice.types"
import { getToday, addDays, formatCurrency } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Save, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

export default function NewInvoicePage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [aiPrompt, setAiPrompt] = useState("")

  const form = useForm<InvoiceFormValues>({
    resolver: zodResolver(InvoiceFormSchema),
    defaultValues: {
      client_name: "",
      client_email: "",
      client_address: "",
      issue_date: getToday(),
      due_date: addDays(getToday(), 30),
      currency: "USD",
      tax_rate: 0,
      discount_amount: 0,
      notes: "",
      items: [
        { description: "", quantity: 1, unit: "hours", unit_price: 0, amount: 0 },
      ],
    },
  })

  function handleParsed(data: ParsedInvoice) {
    form.setValue("client_name", data.client_name ?? "")
    form.setValue("client_email", data.client_email ?? "")
    if (data.issue_date) form.setValue("issue_date", data.issue_date)
    if (data.due_date) form.setValue("due_date", data.due_date)
    if (data.notes) form.setValue("notes", data.notes)
    form.setValue("currency", data.currency ?? "USD")
    form.setValue(
      "items",
      data.items.map((item) => ({
        description: item.description,
        quantity: item.quantity,
        unit: item.unit ?? "hours",
        unit_price: item.unit_price,
        amount: item.amount,
      }))
    )
    setShowForm(true)
  }

  async function onSubmit(values: InvoiceFormValues, status: "draft" | "sent" = "draft") {
    setSaving(true)
    try {
      const res = await fetch("/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          status,
          ai_prompt: aiPrompt || null,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        toast.error(data.error ?? "Failed to save invoice")
        return
      }
      toast.success("Invoice saved!")
      router.push(`/invoices/${data.id}`)
    } catch {
      toast.error("Something went wrong")
    } finally {
      setSaving(false)
    }
  }

  const items = form.watch("items") ?? []
  const taxRate = form.watch("tax_rate") ?? 0
  const discount = form.watch("discount_amount") ?? 0
  const currency = form.watch("currency") ?? "USD"
  const subtotal = items.reduce((s, i) => s + (i.amount || 0), 0)
  const taxAmount = Math.round(subtotal * taxRate / 100 * 100) / 100
  const total = subtotal + taxAmount - discount

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link href="/invoices" className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">New Invoice</h1>
          <p className="text-sm text-gray-500">Use AI to generate from a description</p>
        </div>
      </div>

      {/* AI Prompt */}
      <div className="mb-6">
        <AiPromptInput
          onParsed={(data) => {
            setAiPrompt(data.client_name ? `For ${data.client_name}` : "")
            handleParsed(data)
          }}
        />
      </div>

      {/* Manual toggle */}
      {!showForm && (
        <div className="text-center">
          <button
            onClick={() => setShowForm(true)}
            className="text-sm text-gray-400 hover:text-indigo-600 underline underline-offset-2"
          >
            Or fill in manually
          </button>
        </div>
      )}

      {/* Invoice Form */}
      {showForm && (
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit((v: InvoiceFormValues) => onSubmit(v, "draft"))}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left: Client + Details */}
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Bill To</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <Label>Client Name *</Label>
                        <Input {...form.register("client_name")} placeholder="John Smith" />
                        {form.formState.errors.client_name && (
                          <p className="text-xs text-red-500">{form.formState.errors.client_name.message}</p>
                        )}
                      </div>
                      <div className="space-y-1">
                        <Label>Client Email</Label>
                        <Input {...form.register("client_email")} type="email" placeholder="john@example.com" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label>Client Address</Label>
                      <Input {...form.register("client_address")} placeholder="123 Main St, City, State" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Line Items</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <InvoiceLineItems />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Notes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      {...form.register("notes")}
                      placeholder="Payment instructions, thank you note, etc."
                      className="min-h-[80px] resize-none"
                    />
                  </CardContent>
                </Card>
              </div>

              {/* Right: Invoice Meta + Totals */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Invoice Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-1">
                      <Label>Issue Date</Label>
                      <Input {...form.register("issue_date")} type="date" />
                    </div>
                    <div className="space-y-1">
                      <Label>Due Date</Label>
                      <Input {...form.register("due_date")} type="date" />
                    </div>
                    <div className="space-y-1">
                      <Label>Currency</Label>
                      <select
                        {...form.register("currency")}
                        className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm"
                      >
                        <option value="USD">USD ($)</option>
                        <option value="EUR">EUR (€)</option>
                        <option value="GBP">GBP (£)</option>
                        <option value="CAD">CAD ($)</option>
                        <option value="AUD">AUD ($)</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <Label>Tax Rate (%)</Label>
                      <Input
                        {...form.register("tax_rate", { valueAsNumber: true })}
                        type="number"
                        step="0.01"
                        min="0"
                        max="100"
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label>Discount ($)</Label>
                      <Input
                        {...form.register("discount_amount", { valueAsNumber: true })}
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Totals Summary */}
                <Card className="bg-gray-50">
                  <CardContent className="pt-5 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Subtotal</span>
                      <span className="font-medium">{formatCurrency(subtotal, currency)}</span>
                    </div>
                    {taxRate > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Tax ({taxRate}%)</span>
                        <span className="font-medium">{formatCurrency(taxAmount, currency)}</span>
                      </div>
                    )}
                    {discount > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Discount</span>
                        <span className="font-medium text-green-600">-{formatCurrency(discount, currency)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-base font-bold border-t border-gray-200 pt-2 mt-2">
                      <span>Total</span>
                      <span className="text-indigo-600">{formatCurrency(total, currency)}</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <Button
                    type="button"
                    onClick={form.handleSubmit((v: InvoiceFormValues) => onSubmit(v, "sent"))}
                    disabled={saving}
                    className="w-full bg-indigo-600 hover:bg-indigo-700"
                  >
                    {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                    Save & Mark as Sent
                  </Button>
                  <Button
                    type="submit"
                    disabled={saving}
                    variant="outline"
                    className="w-full"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save as Draft
                  </Button>
                </div>
              </div>
            </div>
          </form>
        </FormProvider>
      )}
    </div>
  )
}
