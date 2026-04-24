"use client"

import { useFieldArray, useFormContext } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"
import { InvoiceFormValues } from "@/lib/validations/invoice.schema"
import { formatCurrency } from "@/lib/utils"

export function InvoiceLineItems() {
  const { register, watch, setValue, formState: { errors } } = useFormContext<InvoiceFormValues>()
  const { fields, append, remove } = useFieldArray<InvoiceFormValues>({
    name: "items",
  })

  const items = watch("items")
  const currency = watch("currency") ?? "USD"

  function updateAmount(index: number) {
    const qty = parseFloat(String(items[index]?.quantity)) || 0
    const price = parseFloat(String(items[index]?.unit_price)) || 0
    const amount = Math.round(qty * price * 100) / 100
    setValue(`items.${index}.amount`, amount)
  }

  function addItem() {
    append({ description: "", quantity: 1, unit: "hours", unit_price: 0, amount: 0 })
  }

  const subtotal = items?.reduce((sum, item) => sum + (item.amount || 0), 0) ?? 0

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 px-2 text-xs font-medium text-gray-500 uppercase tracking-wide w-[40%]">Description</th>
              <th className="text-right py-2 px-2 text-xs font-medium text-gray-500 uppercase tracking-wide w-[10%]">Qty</th>
              <th className="text-right py-2 px-2 text-xs font-medium text-gray-500 uppercase tracking-wide w-[12%]">Unit</th>
              <th className="text-right py-2 px-2 text-xs font-medium text-gray-500 uppercase tracking-wide w-[15%]">Rate</th>
              <th className="text-right py-2 px-2 text-xs font-medium text-gray-500 uppercase tracking-wide w-[15%]">Amount</th>
              <th className="w-[8%]"></th>
            </tr>
          </thead>
          <tbody>
            {fields.map((field, index) => (
              <tr key={field.id} className="border-b border-gray-100">
                <td className="py-2 px-2">
                  <Input
                    {...register(`items.${index}.description`)}
                    placeholder="Service description"
                    className="h-8 text-sm"
                  />
                  {errors.items?.[index]?.description && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.items[index]?.description?.message}
                    </p>
                  )}
                </td>
                <td className="py-2 px-2">
                  <Input
                    {...register(`items.${index}.quantity`, {
                      valueAsNumber: true,
                      onChange: () => updateAmount(index),
                    })}
                    type="number"
                    step="0.001"
                    min="0"
                    className="h-8 text-sm text-right"
                  />
                </td>
                <td className="py-2 px-2">
                  <Input
                    {...register(`items.${index}.unit`)}
                    placeholder="hrs"
                    className="h-8 text-sm text-right"
                  />
                </td>
                <td className="py-2 px-2">
                  <Input
                    {...register(`items.${index}.unit_price`, {
                      valueAsNumber: true,
                      onChange: () => updateAmount(index),
                    })}
                    type="number"
                    step="0.01"
                    min="0"
                    className="h-8 text-sm text-right"
                  />
                </td>
                <td className="py-2 px-2 text-right font-medium text-gray-700">
                  {formatCurrency(items?.[index]?.amount || 0, currency)}
                </td>
                <td className="py-2 px-2 text-center">
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                    disabled={fields.length === 1}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-3">
        <Button type="button" variant="outline" size="sm" onClick={addItem}>
          <Plus className="w-3 h-3 mr-1" /> Add Line Item
        </Button>
        <div className="text-sm text-gray-500">
          Subtotal: <span className="font-semibold text-gray-900">{formatCurrency(subtotal, currency)}</span>
        </div>
      </div>
    </div>
  )
}
