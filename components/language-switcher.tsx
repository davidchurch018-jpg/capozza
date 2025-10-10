"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { i18n, type Locale, localeFlags, localeNames } from "@/i18n/config"

export function LanguageSwitcher({ currentLang }: { currentLang: Locale }) {
  const pathname = usePathname()

  const switchLocale = (newLocale: Locale) => {
    if (!pathname) return "/"
    const segments = pathname.split("/")
    segments[1] = newLocale
    return segments.join("/")
  }

  return (
    <div className="flex items-center gap-2">
      {i18n.locales.map((locale) => {
        const isActive = currentLang === locale
        return (
          <Link
            key={locale}
            href={switchLocale(locale)}
            className={`
              flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium
              transition-all duration-300
              ${
                isActive
                  ? "bg-[#3257D5] text-white shadow-lg"
                  : "text-foreground/70 hover:text-foreground hover:bg-secondary"
              }
            `}
          >
            <span className="text-base">{localeFlags[locale]}</span>
            <span className="hidden sm:inline">{localeNames[locale]}</span>
          </Link>
        )
      })}
    </div>
  )
}
