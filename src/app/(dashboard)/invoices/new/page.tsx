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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Save, ArrowLeft, User, Mail, MapPin, Calendar, DollarSign, Percent, Tag, FileText, StickyNote } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

/* ── Styled section card ── */
function Section({
  icon: Icon,
  title,
  accent = "indigo",
  children,
}: {
  icon: React.ElementType
  title: string
  accent?: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="flex items-center gap-2.5 px-6 py-4 border-b border-gray-100 bg-gray-50/50">
        <div className={`w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0`}>
          <Icon className="w-3.5 h-3.5 text-indigo-600" />
        </div>
        <h2 className="font-semibold text-gray-800 text-sm">{title}</h2>
      </div>
      <div className="p-6">{children}</div>
    </div>
  )
}

/* ── Styled field wrapper ── */
function Field({ label, children, error }: { label: string; children: React.ReactNode; error?: string }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</Label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

/* ── Styled input class ── */
const inputCls = "h-10 bg-white border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10 rounded-xl text-sm"

export default function NewInvoicePage() {
  const router = useRouter()
  const [saving, setSaving]     = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [aiPrompt, setAiPrompt] = useState("")

  const form = useForm<InvoiceFormValues>({
    resolver: zodResolver(InvoiceFormSchema),
    defaultValues: {
      client_name:     "",
      client_email:    "",
      client_address:  "",
      issue_date:      getToday(),
      due_date:        addDays(getToday(), 30),
      currency:        "USD",
      tax_rate:        0,
      discount_amount: 0,
      notes:           "",
      items: [{ description: "", quantity: 1, unit: "hours", unit_price: 0, amount: 0 }],
    },
  })

  function handleParsed(data: ParsedInvoice) {
    form.setValue("client_name",  data.client_name  ?? "")
    form.setValue("client_email", data.client_email ?? "")
    if (data.issue_date) form.setValue("issue_date", data.issue_date)
    if (data.due_date)   form.setValue("due_date",   data.due_date)
    if (data.notes)      form.setValue("notes",      data.notes)
    form.setValue("currency", data.currency ?? "USD")
    form.setValue("items", data.items.map((item) => ({
      description: item.description,
      quantity:    item.quantity,
      unit:        item.unit ?? "hours",
      unit_price:  item.unit_price,
      amount:      item.amount,
    })))
    setShowForm(true)
  }

  async function onSubmit(values: InvoiceFormValues, status: "draft" | "sent" = "draft") {
    setSaving(true)
    try {
      const res  = await fetch("/api/invoices", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ ...values, status, ai_prompt: aiPrompt || null }),
      })
      const data = await res.json()
      if (!res.ok) { toast.error(data.error ?? "Failed to save invoice"); return }
      toast.success("Invoice saved!")
      router.push(`/invoices/${data.id}`)
    } catch {
      toast.error("Something went wrong")
    } finally {
      setSaving(false)
    }
  }

  const items    = form.watch("items")    ?? []
  const taxRate  = form.watch("tax_rate") ?? 0
  const discount = form.watch("discount_amount") ?? 0
  const currency = form.watch("currency") ?? "USD"
  const subtotal = items.reduce((s, i) => s + (i.amount || 0), 0)
  const taxAmount = Math.round(subtotal * taxRate / 100 * 100) / 100
  const total     = subtotal + taxAmount - discount

  return (
    <div className="max-w-6xl">
      {/* Page header */}
      <div className="flex items-center gap-3 mb-7">
        <Link
          href="/invoices"
          className="w-8 h-8 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">New Invoice</h1>
          <p className="text-sm text-gray-400">Describe your work or fill in manually</p>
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
        <div className="text-center py-2">
          <button
            onClick={() => setShowForm(true)}
            className="text-sm text-gray-400 hover:text-indigo-600 underline underline-offset-2 transition-colors"
          >
            Or fill in manually
          </button>
        </div>
      )}

      {/* Invoice Form */}
      {showForm && (
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit((v) => onSubmit(v, "draft"))}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* ── LEFT COLUMN ── */}
              <div className="lg:col-span-2 space-y-6">

                {/* Bill To */}
                <Section icon={User} title="Bill To">
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Client Name *" error={form.formState.errors.client_name?.message}>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                          <Input
                            {...form.register("client_name")}
                            placeholder="John Smith"
                            className={`${inputCls} pl-9`}
                          />
                        </div>
                      </Field>
                      <Field label="Client Email">
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                          <Input
                            {...form.register("client_email")}
                            type="email"
                            placeholder="john@example.com"
                            className={`${inputCls} pl-9`}
                          />
                        </div>
                      </Field>
                    </div>
                    <Field label="Client Address">
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        <Input
                          {...form.register("client_address")}
                          placeholder="123 Main St, City, State"
                          className={`${inputCls} pl-9`}
                        />
                      </div>
                    </Field>
                  </div>
                </Section>

                {/* Line Items */}
                <Section icon={FileText} title="Line Items">
                  <InvoiceLineItems />
                </Section>

                {/* Notes */}
                <Section icon={StickyNote} title="Notes">
                  <Textarea
                    {...form.register("notes")}
                    placeholder="Payment instructions, bank details, thank you note…"
                    className="min-h-[90px] resize-none bg-white border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10 rounded-xl text-sm"
                  />
                </Section>
              </div>

              {/* ── RIGHT COLUMN ── */}
              <div className="space-y-5">

                {/* Invoice Details */}
                <Section icon={Calendar} title="Invoice Details">
                  <div className="space-y-4">
                    <Field label="Issue Date">
                      <Input {...form.register("issue_date")} type="date" className={inputCls} />
                    </Field>
                    <Field label="Due Date">
                      <Input {...form.register("due_date")} type="date" className={inputCls} />
                    </Field>
                    <Field label="Currency">
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none z-10" />
                        <select
                          {...form.register("currency")}
                          className="w-full h-10 pl-9 pr-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10 focus:outline-none appearance-none"
                        >
                          <option value="USD">USD ($)</option>
                          <option value="EUR">EUR (€)</option>
                          <option value="GBP">GBP (£)</option>
                          <option value="CAD">CAD ($)</option>
                          <option value="AUD">AUD ($)</option>
                          <option value="PKR">PKR (₨)</option>
                        </select>
                      </div>
                    </Field>
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Tax Rate (%)">
                        <div className="relative">
                          <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
                          <Input
                            {...form.register("tax_rate", { valueAsNumber: true })}
                            type="number" step="0.01" min="0" max="100" placeholder="0"
                            className={`${inputCls} pl-8`}
                          />
                        </div>
                      </Field>
                      <Field label="Discount ($)">
                        <div className="relative">
                          <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
                          <Input
                            {...form.register("discount_amount", { valueAsNumber: true })}
                            type="number" step="0.01" min="0" placeholder="0.00"
                            className={`${inputCls} pl-8`}
                          />
                        </div>
                      </Field>
                    </div>
                  </div>
                </Section>

                {/* Totals */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="px-5 py-4 space-y-2.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Subtotal</span>
                      <span className="font-medium text-gray-800">{formatCurrency(subtotal, currency)}</span>
                    </div>
                    {taxRate > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Tax ({taxRate}%)</span>
                        <span className="font-medium text-gray-800">{formatCurrency(taxAmount, currency)}</span>
                      </div>
                    )}
                    {discount > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Discount</span>
                        <span className="font-medium text-emerald-600">−{formatCurrency(discount, currency)}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center border-t border-gray-100 pt-3 mt-1">
                      <span className="font-bold text-gray-900">Total</span>
                      <span className="text-lg font-black text-indigo-600">{formatCurrency(total, currency)}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={form.handleSubmit((v) => onSubmit(v, "sent"))}
                    disabled={saving}
                    className="w-full h-11 gradient-animate text-white font-semibold rounded-xl shadow-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    Save & Mark as Sent
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full h-11 bg-white border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center gap-2 disabled:opacity-60 text-sm"
                  >
                    <Save className="w-4 h-4" /> Save as Draft
                  </button>
                </div>
              </div>

            </div>
          </form>
        </FormProvider>
      )}
    </div>
  )
}
