"use client"

import { useFieldArray, useFormContext } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Plus, Trash2 } from "lucide-react"
import { InvoiceFormValues } from "@/lib/validations/invoice.schema"
import { formatCurrency } from "@/lib/utils"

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
          <span key={h} className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
            {h}
          </span>
        ))}
      </div>

      {/* Line item rows */}
      {fields.map((field, index) => (
        <div
          key={field.id}
          className="grid grid-cols-1 md:grid-cols-[1fr_80px_80px_110px_100px_36px] gap-3 items-start bg-gray-50/60 border border-gray-100 rounded-xl p-3 hover:border-indigo-100 hover:bg-indigo-50/20 transition-colors group"
        >
          {/* Description */}
          <div>
            <Input
              {...register(`items.${index}.description`)}
              placeholder="e.g. Web design, consulting…"
              className="h-9 bg-white border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10 text-sm text-gray-800 placeholder:text-gray-400 rounded-lg"
            />
            {errors.items?.[index]?.description && (
              <p className="text-xs text-red-500 mt-1">{errors.items[index]?.description?.message}</p>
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
            className="h-9 bg-white border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10 text-sm text-center rounded-lg"
          />

          {/* Unit */}
          <Input
            {...register(`items.${index}.unit`)}
            placeholder="hrs"
            className="h-9 bg-white border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10 text-sm text-center rounded-lg"
          />

          {/* Rate */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none">$</span>
            <Input
              {...register(`items.${index}.unit_price`, {
                valueAsNumber: true,
                onChange: () => updateAmount(index),
              })}
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              className="h-9 pl-6 bg-white border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10 text-sm text-right rounded-lg"
            />
          </div>

          {/* Amount (read-only) */}
          <div className="h-9 flex items-center justify-end px-3 bg-indigo-50 border border-indigo-100 rounded-lg">
            <span className="text-sm font-semibold text-indigo-700">
              {formatCurrency(items?.[index]?.amount || 0, currency)}
            </span>
          </div>

          {/* Delete */}
          <div className="flex items-center justify-center h-9">
            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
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
          className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors border border-indigo-200 hover:border-indigo-300"
        >
          <Plus className="w-3.5 h-3.5" /> Add Line Item
        </button>

        <div className="text-sm text-gray-500">
          Subtotal:{" "}
          <span className="font-bold text-gray-900 ml-1">{formatCurrency(subtotal, currency)}</span>
        </div>
      </div>
    </div>
  )
}
