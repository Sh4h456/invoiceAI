import { createClient } from "@/lib/supabase/server"
import { parseInvoicePrompt } from "@/lib/ai/parse-invoice"
import { getToday } from "@/lib/utils"
import { NextResponse } from "next/server"
import { z } from "zod"

const RequestSchema = z.object({
  prompt: z.string().min(1).max(1000),
})

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }

  const parsed = RequestSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
  }

  try {
    const result = await parseInvoicePrompt(parsed.data.prompt, getToday())
    return NextResponse.json(result)
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to parse invoice"
    return NextResponse.json({ error: message }, { status: 422 })
  }
}
