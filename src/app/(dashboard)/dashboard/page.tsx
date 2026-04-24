import { createClient } from "@/lib/supabase/server"
import { formatCurrency } from "@/lib/utils"
import { DashboardClient } from "@/components/dashboard/DashboardClient"

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const [{ data: invoices }, { data: profile }] = await Promise.all([
    supabase
      .from("invoices")
      .select("*")
      .eq("user_id", user!.id)
      .neq("status", "cancelled")
      .order("created_at", { ascending: false })
      .limit(50),
    supabase.from("profiles").select("company_name").eq("id", user!.id).single(),
  ])

  const all = invoices ?? []
  const totalBilled = all.reduce((s, inv) => s + (inv.total ?? 0), 0)
  const totalPaid = all.filter((i) => i.status === "paid").reduce((s, i) => s + i.total, 0)
  const unpaid = all.filter((i) => i.status === "sent" || i.status === "draft")
  const overdue = all.filter((i) => i.status === "overdue")
  const recent = all.slice(0, 5)

  const stats = [
    {
      label: "Total Billed",
      value: formatCurrency(totalBilled),
      iconName: "dollar" as const,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      border: "border-indigo-100",
    },
    {
      label: "Total Paid",
      value: formatCurrency(totalPaid),
      iconName: "file" as const,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-100",
    },
    {
      label: "Awaiting Payment",
      value: unpaid.length.toString(),
      iconName: "clock" as const,
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-100",
    },
    {
      label: "Overdue",
      value: overdue.length.toString(),
      iconName: "alert" as const,
      color: "text-rose-600",
      bg: "bg-rose-50",
      border: "border-rose-100",
    },
  ]

  return (
    <DashboardClient
      companyName={profile?.company_name ?? null}
      stats={stats}
      recent={recent}
    />
  )
}
