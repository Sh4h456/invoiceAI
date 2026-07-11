import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Sidebar } from "@/components/layout/Sidebar"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {/* top padding on mobile to clear the fixed header, bottom padding to clear bottom nav */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-24 md:pt-8 md:pb-8">
          {children}
        </div>
      </main>
    </div>
  )
}
