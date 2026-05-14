import type { Metadata } from "next"
import { ClerkProvider } from "@clerk/nextjs"
import { DM_Serif_Display, DM_Mono, Outfit } from "next/font/google"
import "./globals.css"

const outfit = Outfit({ subsets: ["latin"], variable: "--font-sans" })
const dmSerif = DM_Serif_Display({ weight: ["400"], style: ["normal","italic"], subsets: ["latin"], variable: "--font-serif" })
const dmMono = DM_Mono({ weight: ["400","500"], subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "FocusBlock — Study smarter, not harder",
  description: "Smart Pomodoro timer, AI daily planner, and focus analytics for students.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${outfit.variable} ${dmSerif.variable} ${dmMono.variable}`}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  )
}