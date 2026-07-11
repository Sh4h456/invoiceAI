"use client"

import { useState, useEffect } from "react"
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
  children,
}: {
  icon: React.ElementType
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="panel rounded-2xl overflow-hidden">
      <div className="flex items-center gap-2.5 px-6 py-4 border-b border-white/[0.06] bg-white/[0.02]">
        <div className="w-7 h-7 rounded-lg bg-brand-500/15 border border-brand-500/20 flex items-center justify-center flex-shrink-0">
          <Icon className="w-3.5 h-3.5 text-brand-400" />
        </div>
        <h2 className="font-medium text-zinc-200 text-sm">{title}</h2>
      </div>
      <div className="p-6">{children}</div>
    </div>
  )
}

/* ── Styled field wrapper ── */
function Field({ label, children, error }: { label: string; children: React.ReactNode; error?: string }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider">{label}</Label>
      {children}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
}

/* ── Styled input class ── */
const inputCls = "h-10 rounded-xl bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-brand-500/60 focus-visible:ring-offset-0 focus-visible:border-brand-500/50 text-sm [color-scheme:dark]"

const DRAFT_KEY = "invoiceai_new_draft"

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

  // Restore on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY)
      if (!saved) return
      const { values, showForm: sf, prompt } = JSON.parse(saved)
      if (values) form.reset(values)
      if (sf)     setShowForm(true)
      if (prompt) setAiPrompt(prompt)
    } catch {}
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Auto-save on every change
  const watchedValues = form.watch()
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({
        values: watchedValues,
        showForm,
        prompt: aiPrompt,
      }))
    } catch {}
  }, [watchedValues, showForm, aiPrompt])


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
      localStorage.removeItem(DRAFT_KEY)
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
          className="w-8 h-8 flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.07] hover:bg-white/[0.08] text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-white">New Invoice</h1>
          <p className="text-sm text-zinc-500">Describe your work or fill in manually</p>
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
            className="text-sm text-zinc-500 hover:text-brand-300 underline underline-offset-4 transition-colors"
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
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 pointer-events-none" />
                          <Input
                            {...form.register("client_name")}
                            placeholder="John Smith"
                            className={`${inputCls} pl-9`}
                          />
                        </div>
                      </Field>
                      <Field label="Client Email">
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 pointer-events-none" />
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
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 pointer-events-none" />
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
                    className="min-h-[90px] resize-none rounded-xl bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-brand-500/60 focus-visible:ring-offset-0 focus-visible:border-brand-500/50 text-sm"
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
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 pointer-events-none z-10" />
                        <select
                          {...form.register("currency")}
                          className="w-full h-10 pl-9 pr-3 rounded-xl border border-white/10 bg-white/[0.04] text-sm text-white focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/30 focus:outline-none appearance-none [&>option]:bg-raised [&>option]:text-white"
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
                          <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600 pointer-events-none" />
                          <Input
                            {...form.register("tax_rate", { valueAsNumber: true })}
                            type="number" step="0.01" min="0" max="100" placeholder="0"
                            className={`${inputCls} pl-8`}
                          />
                        </div>
                      </Field>
                      <Field label="Discount ($)">
                        <div className="relative">
                          <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600 pointer-events-none" />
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
                <div className="panel rounded-2xl overflow-hidden">
                  <div className="px-5 py-4 space-y-2.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-500">Subtotal</span>
                      <span className="font-mono text-zinc-200">{formatCurrency(subtotal, currency)}</span>
                    </div>
                    {taxRate > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-500">Tax ({taxRate}%)</span>
                        <span className="font-mono text-zinc-200">{formatCurrency(taxAmount, currency)}</span>
                      </div>
                    )}
                    {discount > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-500">Discount</span>
                        <span className="font-mono text-emerald-300">−{formatCurrency(discount, currency)}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center border-t border-white/[0.08] pt-3 mt-1">
                      <span className="font-medium text-white">Total</span>
                      <span className="text-lg font-mono font-semibold text-brand-300">{formatCurrency(total, currency)}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={form.handleSubmit((v) => onSubmit(v, "sent"))}
                    disabled={saving}
                    className="w-full h-11 bg-white text-zinc-950 font-medium rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    Save &amp; Mark as Sent
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full h-11 glass text-zinc-200 font-medium rounded-xl hover:bg-white/[0.07] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 text-sm"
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
