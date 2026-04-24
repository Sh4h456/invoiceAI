"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Save, Building2, MapPin, FileText, CreditCard } from "lucide-react"
import { toast } from "sonner"
import { BusinessProfile } from "@/types/invoice.types"

function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      {hint && <p className="text-xs text-gray-400">{hint}</p>}
      {children}
    </div>
  )
}

function Section({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: React.ElementType
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center">
          <Icon className="w-4 h-4 text-indigo-600" />
        </div>
        <div>
          <h2 className="font-semibold text-gray-900 text-sm">{title}</h2>
          <p className="text-xs text-gray-400">{description}</p>
        </div>
      </div>
      <div className="px-6 py-5 space-y-4">{children}</div>
    </div>
  )
}

const inputClass =
  "w-full h-9 px-3 rounded-md border border-gray-300 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"

export default function SettingsPage() {
  const [profile, setProfile] = useState<Partial<BusinessProfile>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((data) => {
        setProfile(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSaving(true)
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    })
    if (res.ok) {
      toast.success("Business profile saved!")
    } else {
      toast.error("Failed to save profile")
    }
    setSaving(false)
  }

  function update(key: keyof BusinessProfile, value: string | number) {
    setProfile((prev) => ({ ...prev, [key]: value }))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    )
  }

  return (
    <div className="max-w-2xl">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Business Settings</h1>
        <p className="text-sm text-gray-500 mt-1">
          This information appears on all your invoices and PDFs.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">

        {/* Company Information */}
        <Section
          icon={Building2}
          title="Company Information"
          description="Your business name and contact details"
        >
          <div className="grid grid-cols-2 gap-4">
            <Field label="Company Name">
              <input
                className={inputClass}
                value={profile.company_name ?? ""}
                onChange={(e) => update("company_name", e.target.value)}
                placeholder="Acme Design Studio"
              />
            </Field>
            <Field label="Your Name">
              <input
                className={inputClass}
                value={profile.owner_name ?? ""}
                onChange={(e) => update("owner_name", e.target.value)}
                placeholder="Jane Doe"
              />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Email">
              <input
                className={inputClass}
                type="email"
                value={profile.email ?? ""}
                onChange={(e) => update("email", e.target.value)}
                placeholder="hello@company.com"
              />
            </Field>
            <Field label="Phone">
              <input
                className={inputClass}
                value={profile.phone ?? ""}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="+1 (555) 000-0000"
              />
            </Field>
          </div>
          <Field label="Website">
            <input
              className={inputClass}
              value={profile.website ?? ""}
              onChange={(e) => update("website", e.target.value)}
              placeholder="https://yourcompany.com"
            />
          </Field>
        </Section>

        {/* Address */}
        <Section
          icon={MapPin}
          title="Business Address"
          description="Shown on invoices below your company name"
        >
          <Field label="Address Line 1">
            <input
              className={inputClass}
              value={profile.address_line1 ?? ""}
              onChange={(e) => update("address_line1", e.target.value)}
              placeholder="123 Business Ave"
            />
          </Field>
          <Field label="Address Line 2">
            <input
              className={inputClass}
              value={profile.address_line2 ?? ""}
              onChange={(e) => update("address_line2", e.target.value)}
              placeholder="Suite 100 (optional)"
            />
          </Field>
          <div className="grid grid-cols-3 gap-4">
            <Field label="City">
              <input
                className={inputClass}
                value={profile.city ?? ""}
                onChange={(e) => update("city", e.target.value)}
                placeholder="New York"
              />
            </Field>
            <Field label="State">
              <input
                className={inputClass}
                value={profile.state ?? ""}
                onChange={(e) => update("state", e.target.value)}
                placeholder="NY"
              />
            </Field>
            <Field label="ZIP Code">
              <input
                className={inputClass}
                value={profile.postal_code ?? ""}
                onChange={(e) => update("postal_code", e.target.value)}
                placeholder="10001"
              />
            </Field>
          </div>
        </Section>

        {/* Invoice Settings */}
        <Section
          icon={FileText}
          title="Invoice Settings"
          description="Numbering, tax, and default payment terms"
        >
          <div className="grid grid-cols-2 gap-4">
            <Field label="Invoice Prefix" hint="e.g. INV → INV-0001">
              <input
                className={inputClass}
                value={profile.invoice_prefix ?? "INV"}
                onChange={(e) => update("invoice_prefix", e.target.value)}
                placeholder="INV"
                maxLength={10}
              />
            </Field>
            <Field label="Default Tax Rate (%)" hint="Applied to all new invoices">
              <input
                className={inputClass}
                type="number"
                value={profile.tax_rate ?? 0}
                onChange={(e) => update("tax_rate", parseFloat(e.target.value) || 0)}
                placeholder="0"
                step="0.01"
                min="0"
                max="100"
              />
            </Field>
          </div>
          <Field label="Tax ID / VAT Number">
            <input
              className={inputClass}
              value={profile.tax_id ?? ""}
              onChange={(e) => update("tax_id", e.target.value)}
              placeholder="EIN: 12-3456789"
            />
          </Field>
          <Field label="Default Payment Terms">
            <input
              className={inputClass}
              value={profile.payment_terms ?? "Net 30"}
              onChange={(e) => update("payment_terms", e.target.value)}
              placeholder="Net 30"
            />
          </Field>
        </Section>

        {/* Payment Notes */}
        <Section
          icon={CreditCard}
          title="Payment Notes"
          description="Printed at the bottom of every invoice"
        >
          <textarea
            className="w-full px-3 py-2 rounded-md border border-gray-300 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition resize-none min-h-[100px]"
            value={profile.payment_notes ?? ""}
            onChange={(e) => update("payment_notes", e.target.value)}
            placeholder="e.g. Please pay via bank transfer to Account #1234, Routing #5678. Thank you for your business!"
          />
        </Section>

        {/* Save Button */}
        <div className="pt-2">
          <Button
            type="submit"
            disabled={saving}
            className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm"
          >
            {saving ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Saving…</>
            ) : (
              <><Save className="w-4 h-4 mr-2" />Save Settings</>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
