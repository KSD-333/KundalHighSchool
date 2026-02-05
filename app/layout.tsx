import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: {
    default: "Academic High & Jr. College, Kundal | Shaping Futures",
    template: "%s | Academic High & Jr. College, Kundal",
  },
  description:
    "Academic High & Jr. College, Kundal - A premier educational institution offering quality education from Grade 6 to XII. Admissions open for High School and Junior College streams in Science, Commerce, and Arts.",
  keywords: [
    "Academic High School Kundal",
    "Junior College Kundal",
    "Education Kundal",
    "CBSE School",
    "Science Commerce Arts",
    "Best School in Kundal",
  ],
  authors: [{ name: "Academic High & Jr. College, Kundal" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://academickundal.edu.in",
    siteName: "Academic High & Jr. College, Kundal",
    title: "Academic High & Jr. College, Kundal | Shaping Futures",
    description:
      "A premier educational institution offering quality education from Grade 6 to XII.",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
