"use client"

import { useState, useEffect } from "react"
import { Calendar, Phone, X } from "lucide-react"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/get-dictionary"

export function MobileStickyButton({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [isVisible, setIsVisible] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Mostra il button dopo 300px di scroll (dopo la hero)
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Overlay quando espanso */}
      {isExpanded && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsExpanded(false)}
        />
      )}

      {/* Mobile Sticky Bottom Button */}
      <div 
        className={`fixed bottom-0 left-0 right-0 z-50 lg:hidden transition-all duration-300 ${
          isVisible ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {/* Expanded Options */}
        {isExpanded && (
          <div 
            className="bg-white border-t-2 border-[#3257D5]/20 px-4 py-4 space-y-3 shadow-2xl animate-slide-up"
            style={{
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            }}
          >
            <a
              href="tel:0832347847"
              className="flex items-center justify-center gap-3 w-full py-4 bg-white border-2 border-[#3257D5] text-[#3257D5] rounded-xl font-semibold shadow-md active:scale-95 transition-transform"
            >
              <Phone className="w-5 h-5" />
              <span>{dict.mobileStickyCta.call}</span>
            </a>
            
            <button
              className="flex items-center justify-center gap-3 w-full py-4 bg-[#EA580C] text-white rounded-xl font-semibold shadow-md active:scale-95 transition-transform"
              onClick={() => {
                // TODO: Aprire modale TidyCal o redirect a pagina booking
                console.log('Apri sistema booking TidyCal')
                setIsExpanded(false)
              }}
            >
              <Calendar className="w-5 h-5" />
              <span>{dict.mobileStickyCta.book}</span>
            </button>

            <button
              onClick={() => setIsExpanded(false)}
              className="flex items-center justify-center gap-2 w-full py-3 bg-slate-100 text-slate-600 rounded-xl font-medium active:scale-95 transition-transform"
            >
              <X className="w-4 h-4" />
              <span>{lang === 'it' ? 'Chiudi' : 'Close'}</span>
            </button>
          </div>
        )}

        {/* Main CTA Button */}
        <div 
          className="px-4 py-3 shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.98) 0%, rgba(40, 70, 180, 0.95) 100%)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          }}
        >
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center justify-center gap-3 w-full py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold text-lg shadow-lg active:scale-95 transition-all backdrop-blur-sm border border-white/20"
          >
            <Calendar className="w-6 h-6" />
            <span>{dict.mobileStickyCta.bookVisit}</span>
          </button>
        </div>

        {/* Safe Area Spacer for iOS */}
        <div className="h-[env(safe-area-inset-bottom)] bg-[#3257D5]" />
      </div>
    </>
  )
}

// TODO CHECKLIST:
// ✅ Mobile sticky button structure ready
// ⏳ TidyCal integration URL
// ⏳ WhatsApp Business link (opzionale)
// ⏳ Analytics tracking per click CTA
