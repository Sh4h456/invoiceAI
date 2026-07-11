"use client"

import { useFieldArray, useFormContext } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Plus, Trash2 } from "lucide-react"
import { InvoiceFormValues } from "@/lib/validations/invoice.schema"
import { formatCurrency } from "@/lib/utils"

const cellCls =
  "h-9 rounded-lg bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 text-sm focus-visible:ring-brand-500/60 focus-visible:ring-offset-0 focus-visible:border-brand-500/50"

export function InvoiceLineItems() {
  const { register, watch, setValue, formState: { errors } } = useFormContext<InvoiceFormValues>()
  const { fields, append, remove } = useFieldArray<InvoiceFormValues>({ name: "items" })

  const items    = watch("items")
  const currency = watch("currency") ?? "USD"

  function updateAmount(index: number) {
    const qty   = parseFloat(String(items[index]?.quantity))   || 0
    const price = parseFloat(String(items[index]?.unit_price)) || 0
    setValue(`items.${index}.amount`, Math.round(qty * price * 100) / 100)
  }

  const subtotal = items?.reduce((s, i) => s + (i.amount || 0), 0) ?? 0

  return (
    <div className="space-y-3">
      {/* Column headers */}
      <div className="hidden md:grid grid-cols-[1fr_80px_80px_110px_100px_36px] gap-3 px-1">
        {["Description", "Qty", "Unit", "Rate", "Amount", ""].map((h) => (
          <span key={h} className="text-[11px] font-medium text-zinc-600 uppercase tracking-wider">
            {h}
          </span>
        ))}
      </div>

      {/* Line item rows */}
      {fields.map((field, index) => (
        <div
          key={field.id}
          className="grid grid-cols-1 md:grid-cols-[1fr_80px_80px_110px_100px_36px] gap-3 items-start rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 hover:border-white/[0.1] transition-colors group"
        >
          {/* Description */}
          <div>
            <Input
              {...register(`items.${index}.description`)}
              placeholder="e.g. Web design, consulting…"
              className={cellCls}
            />
            {errors.items?.[index]?.description && (
              <p className="text-xs text-red-400 mt-1">{errors.items[index]?.description?.message}</p>
            )}
          </div>

          {/* Quantity */}
          <Input
            {...register(`items.${index}.quantity`, {
              valueAsNumber: true,
              onChange: () => updateAmount(index),
            })}
            type="number"
            step="0.001"
            min="0"
            placeholder="1"
            className={`${cellCls} text-center font-mono`}
          />

          {/* Unit */}
          <Input
            {...register(`items.${index}.unit`)}
            placeholder="hrs"
            className={`${cellCls} text-center`}
          />

          {/* Rate */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600 text-sm pointer-events-none">$</span>
            <Input
              {...register(`items.${index}.unit_price`, {
                valueAsNumber: true,
                onChange: () => updateAmount(index),
              })}
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              className={`${cellCls} pl-6 text-right font-mono`}
            />
          </div>

          {/* Amount (read-only) */}
          <div className="h-9 flex items-center justify-end px-3 rounded-lg bg-brand-500/10 border border-brand-500/20">
            <span className="text-sm font-mono font-medium text-brand-300">
              {formatCurrency(items?.[index]?.amount || 0, currency)}
            </span>
          </div>

          {/* Delete */}
          <div className="flex items-center justify-center h-9">
            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-zinc-600 hover:text-red-400 hover:bg-red-400/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}

      {/* Footer */}
      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={() => append({ description: "", quantity: 1, unit: "hours", unit_price: 0, amount: 0 })}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-300 hover:text-brand-400 hover:bg-brand-500/10 px-3 py-1.5 rounded-lg transition-colors border border-brand-500/25 hover:border-brand-500/40"
        >
          <Plus className="w-3.5 h-3.5" /> Add Line Item
        </button>

        <div className="text-sm text-zinc-500">
          Subtotal:{" "}
          <span className="font-mono font-medium text-white ml-1">{formatCurrency(subtotal, currency)}</span>
        </div>
      </div>
    </div>
  )
}
