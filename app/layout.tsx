import type { Metadata } from "next"
import { ADLaM_Display, Inter, IBM_Plex_Mono } from "next/font/google"
import "./globals.css"

// 1. CONFIGURATION (This is where you define fonts)
const clashStyle = ADLaM_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-clash",
})

const monoStyle = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
})

const sansStyle = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Mantle RWA | Liquidity Hub",
  description: "Real World Assets powered by Mantle Network",
}

// 2. THE COMPONENT FUNCTION (This is where the UI lives)
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${clashStyle.variable} ${monoStyle.variable} ${sansStyle.variable}`}>
      <body className="bg-[#020617] text-slate-200 font-sans antialiased">
        {children}
      </body>
    </html>
  )
}