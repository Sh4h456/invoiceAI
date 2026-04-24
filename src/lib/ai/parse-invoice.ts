import { GoogleGenerativeAI } from "@google/generative-ai"
import { ParsedInvoiceSchema } from "@/lib/validations/invoice.schema"
import { ParsedInvoice } from "@/types/invoice.types"

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!)

const SYSTEM_PROMPT = `You are an invoice data extractor. Extract structured invoice data from natural language descriptions.

Always respond with ONLY a valid JSON object. No markdown, no explanation, no code fences — just raw JSON.

The JSON must follow this exact schema:
{
  "client_name": string | null,
  "client_email": string | null,
  "items": [
    {
      "description": string,
      "quantity": number,
      "unit": string | null,
      "unit_price": number,
      "amount": number
    }
  ],
  "subtotal": number,
  "issue_date": string | null,
  "due_date": string | null,
  "notes": string | null,
  "currency": string
}

Rules:
- If no client name is mentioned, set client_name to null
- Generate a clear, professional description from context (e.g. "8 hours at $12.51/hour" → "Professional Services")
- If "net 30", "net 15", "net 60" is mentioned, calculate due_date from today accordingly
- Always compute amount = quantity * unit_price, rounded to 2 decimal places
- subtotal = sum of all item amounts, rounded to 2 decimal places
- If multiple items are mentioned, create multiple items in the array
- Extract currency from symbol ($ = USD, € = EUR, £ = GBP, default USD)
- Never hallucinate data not present in the prompt
- issue_date defaults to today if not specified`

export async function parseInvoicePrompt(
  prompt: string,
  today: string
): Promise<ParsedInvoice> {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: SYSTEM_PROMPT.replace("{TODAY}", today),
  })

  const result = await model.generateContent(prompt)
  const text = result.response.text().trim()

  // Strip markdown code fences if Gemini adds them anyway
  const json = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim()

  let parsed: unknown
  try {
    parsed = JSON.parse(json)
  } catch {
    throw new Error("AI returned invalid JSON. Please try rephrasing your prompt.")
  }

  const validation = ParsedInvoiceSchema.safeParse(parsed)
  if (!validation.success) {
    throw new Error("AI response did not match expected format. Please try again.")
  }

  return validation.data as ParsedInvoice
}
