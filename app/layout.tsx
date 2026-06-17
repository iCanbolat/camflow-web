import type { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "CamFlow — Jobsite photos, organized",
  description:
    "Capture, annotate, and share jobsite photos that organize themselves. GPS-stamped capture, before/after comparisons, branded PDF reports, and AR measurement — built for field crews, works fully offline.",
  openGraph: {
    title: "CamFlow — Jobsite photos, organized",
    description:
      "The photo documentation app for construction, renovation, and service crews. Capture, annotate, report — all offline-first.",
    type: "website",
  },
}

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
