import type { Metadata } from "next"
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import { Toaster } from "@/components/ui/sonner"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-display",
})

export const metadata: Metadata = {
  title: "InvoiceAI — AI-Powered Invoice Generator",
  description: "Generate professional invoices from plain English in seconds.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} font-sans bg-background text-foreground antialiased`}
      >
        {children}
        <Toaster richColors theme="dark" position="top-right" />
        <Script
          src="https://www.bookingiqapp.com/widget.js?v=11"
          data-business-id="lemon-pepper-holdings"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
