import { Badge } from "@/components/ui/badge"
import { InvoiceStatus } from "@/types/invoice.types"
import { cn } from "@/lib/utils"

const config: Record<InvoiceStatus, { label: string; className: string; dot: string }> = {
  draft: { label: "Draft", className: "bg-white/[0.06] text-zinc-400 border-white/10", dot: "bg-zinc-500" },
  sent: { label: "Sent", className: "bg-blue-400/10 text-blue-300 border-blue-400/20", dot: "bg-blue-400" },
  paid: { label: "Paid", className: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20", dot: "bg-emerald-400" },
  overdue: { label: "Overdue", className: "bg-red-400/10 text-red-300 border-red-400/20", dot: "bg-red-400" },
  cancelled: { label: "Cancelled", className: "bg-white/[0.04] text-zinc-500 border-white/[0.06]", dot: "bg-zinc-600" },
}

export function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) {
  const { label, className, dot } = config[status] ?? config.draft
  return (
    <Badge className={cn("font-medium text-xs gap-1.5 border hover:bg-inherit", className)} variant="secondary">
      <span className={cn("w-1.5 h-1.5 rounded-full", dot)} />
      {label}
    </Badge>
  )
}
