"use client"

import { i18n, type Locale, localeFlags } from "@/i18n/config"
import { usePathname } from "next/navigation"
import Link from "next/link"

export function FloatingLanguageSwitcher({ currentLang }: { currentLang: Locale }) {
  const pathname = usePathname()

  const switchLocale = (newLocale: Locale) => {
    const segments = pathname.split("/")
    segments[1] = newLocale
    return segments.join("/")
  }

  return (
    <div className="fixed top-6 right-6 z-50 hidden lg:block">
      {/* 💎 Minimal Horizontal Liquid Glass Pill */}
      <div 
        className="rounded-full px-2 py-1.5 border shadow-lg flex items-center gap-1"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.08) 100%)',
          backdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
          WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
          borderColor: 'rgba(50, 87, 213, 0.2)',
          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 4px 16px rgba(50, 87, 213, 0.1)',
        }}
      >
        {i18n.locales.map((locale) => {
          const isActive = currentLang === locale
          return (
            <Link
              key={locale}
              href={switchLocale(locale)}
              className={`
                group relative w-8 h-8 rounded-full flex items-center justify-center text-lg
                transition-all duration-300 overflow-hidden
                ${isActive 
                  ? 'scale-100' 
                  : 'scale-95 opacity-60 hover:scale-100 hover:opacity-100'
                }
              `}
              style={isActive ? {
                background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.25) 0%, rgba(50, 87, 213, 0.15) 100%)',
                boxShadow: '0 2px 8px rgba(50, 87, 213, 0.3)',
                border: '1px solid rgba(50, 87, 213, 0.3)',
              } : {
                background: 'transparent',
                border: '1px solid transparent',
              }}
              aria-label={`Switch to ${locale}`}
            >
              {/* Hover Glow (solo non-attivi) */}
              {!isActive && (
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-full"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(50, 87, 213, 0.1) 0%, transparent 70%)',
                  }}
                />
              )}
              
              {/* Flag Emoji */}
              <span className="relative z-10">
                {localeFlags[locale]}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
