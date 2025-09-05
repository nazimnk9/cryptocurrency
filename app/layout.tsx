import type React from "react"
import { Oxanium, Montserrat } from "next/font/google"
import "./globals.css"

const oxanium = Oxanium({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-oxanium",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
})

export const metadata = {
  title: "Mycoinpoll - Cryptocurrency Dashboard",
  description: "Professional cryptocurrency dashboard for ECM coin management",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${oxanium.variable} ${montserrat.variable} antialiased`}>
      <body>{children}</body>
    </html>
  )
}
