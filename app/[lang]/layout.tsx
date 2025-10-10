import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Lato } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "../globals.css"
import { Suspense } from "react"
import { i18n, type Locale } from "@/i18n/config"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
})

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>
}): Promise<Metadata> {
  const { lang } = await params
  
  // Validate locale
  const validLang = i18n.locales.includes(lang) ? lang : i18n.defaultLocale
  
  const metadata = {
    it: {
      title: "Dr. Luciano Capozza | Odontoiatria di Eccellenza a Lecce",
      description:
        "Scopri l'odontoiatria di eccellenza con il Dr. Luciano Capozza a Lecce. Dal 1995 al servizio delle famiglie con cure complete e tecnologie avanzate.",
      keywords:
        "dentista Lecce, clinica dentale Lecce, odontoiatria Lecce, implantologia, ortodonzia, sbiancamento denti, cure dentali famiglia",
    },
    en: {
      title: "Dr. Luciano Capozza | Excellence Dentistry in Lecce",
      description:
        "Discover excellence dentistry with Dr. Luciano Capozza in Lecce. Since 1995 serving families with comprehensive care and advanced technologies.",
      keywords:
        "dentist Lecce, dental clinic Lecce Italy, dentistry Lecce, dental implants, orthodontics, teeth whitening, family dental care",
    },
  }

  return {
    title: metadata[validLang].title,
    description: metadata[validLang].description,
    keywords: metadata[validLang].keywords,
    generator: "v0.app",
  }
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ lang: Locale }>
}>) {
  const { lang } = await params

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className={`font-sans ${lato.variable} ${playfair.variable} ${GeistMono.variable} antialiased`} suppressHydrationWarning>
        <Suspense fallback={null}>
          {children}
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
