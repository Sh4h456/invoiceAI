# InvoiceAI - Setup Guide

## 1. Set up Supabase

1. Go to https://supabase.com and create a new project
2. In the Supabase dashboard → SQL Editor, run the contents of `supabase/migrations/001_setup.sql`
3. Copy your project credentials to `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL` → Project Settings → API → Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` → Project Settings → API → anon public key
   - `SUPABASE_SERVICE_ROLE_KEY` → Project Settings → API → service_role key

## 2. Get your Anthropic API key

1. Go to https://console.anthropic.com
2. Create an API key
3. Add to `.env.local` as `ANTHROPIC_API_KEY`

## 3. Configure email confirmation (optional)

In Supabase → Authentication → Email settings, you can disable email confirmation for faster local testing.

## 4. Run the app

```bash
npm run dev
```

Open http://localhost:3000

## 5. First-time flow

1. Sign up at `/signup`
2. Confirm email (or skip if disabled)
3. You'll be redirected to `/dashboard`
4. Go to **Settings** → fill in your business details
5. Go to **Invoices** → **New Invoice**
6. Type a prompt like: *"Worked 8 hours at $75/hour for John Smith, net 30"*
7. Click **Generate Invoice**
8. Review the pre-filled form, adjust if needed
9. Click **Save & Mark as Sent** or **Save as Draft**
10. Download the PDF from the invoice detail page

## Environment Variables

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Project Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Project Settings → API |
| `ANTHROPIC_API_KEY` | console.anthropic.com |
