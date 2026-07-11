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
      color: "text-brand-300",
      bg: "bg-brand-500/15",
      border: "border-white/[0.08]",
    },
    {
      label: "Total Paid",
      value: formatCurrency(totalPaid),
      iconName: "file" as const,
      color: "text-emerald-300",
      bg: "bg-emerald-400/10",
      border: "border-white/[0.08]",
    },
    {
      label: "Awaiting Payment",
      value: unpaid.length.toString(),
      iconName: "clock" as const,
      color: "text-amber-300",
      bg: "bg-amber-400/10",
      border: "border-white/[0.08]",
    },
    {
      label: "Overdue",
      value: overdue.length.toString(),
      iconName: "alert" as const,
      color: "text-red-300",
      bg: "bg-red-400/10",
      border: "border-white/[0.08]",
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
