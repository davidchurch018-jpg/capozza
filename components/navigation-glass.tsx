"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Calendar, Menu, X } from "lucide-react"
import Image from "next/image"
import { LanguageSwitcher } from "@/components/language-switcher"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/get-dictionary"

export function NavigationGlass({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const navigationItems = [
    { name: dict.navigation.home, href: "#", id: "home" },
    { name: dict.navigation.about, href: "#about", id: "about" },
    { name: dict.navigation.services, href: "#services", id: "services" },
    { name: dict.navigation.gallery, href: "#gallery", id: "gallery" },
    { name: dict.navigation.testimonials, href: "#testimonials", id: "testimonials" },
    { name: dict.navigation.contact, href: "#contact", id: "contact" },
  ]
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      // Considera "scrolled" dopo 100px di scroll (circa dopo la hero)
      setIsScrolled(scrollPosition > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (href: string, id: string) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      const element = document.getElementById(id)
      if (element) {
        const offsetTop = element.offsetTop - 80
        window.scrollTo({ top: offsetTop, behavior: 'smooth' })
      }
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      {/* 🎯 STICKY NAVIGATION - Sempre visibile */}
      <nav className="fixed top-0 left-0 right-0 z-50 pt-6 px-6">
        <div 
          className={`glass-nav max-w-6xl mx-auto rounded-2xl transition-all duration-500 ease-out ${
            isScrolled 
              ? 'shadow-2xl border-2 border-[#3257D5]/20' 
              : 'shadow-lg border border-white/10'
          }`}
          style={{
            backdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'blur(10px) saturate(120%)',
            WebkitBackdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'blur(10px) saturate(120%)',
            background: isScrolled 
              ? 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)'
              : 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
          }}
        >
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 lg:h-20">
              <div 
                className="flex-shrink-0 cursor-pointer"
                onClick={() => scrollToSection("#", "home")}
              >
                <div className="flex items-center space-x-3">
                  <Image
                    src="/logo.png"
                    alt="Dr. Luciano Capozza Logo"
                    width={90}
                    height={90}
                    className="w-16 h-16 lg:w-20 lg:h-20 object-contain drop-shadow-lg"
                    priority
                  />
                  <span className="font-serif text-lg lg:text-xl font-medium text-foreground drop-shadow-lg font-bold">
                    L.C. Oral Wellness
                  </span>
                </div>
              </div>

              <div className="hidden lg:flex items-center space-x-1">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.href, item.id)}
                    className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 text-white hover:text-white font-semibold shadow-md relative overflow-hidden"
                    style={{
                      background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.75) 0%, rgba(40, 70, 180, 0.7) 100%)',
                      backdropFilter: 'blur(20px) saturate(200%) contrast(130%)',
                      WebkitBackdropFilter: 'blur(20px) saturate(200%) contrast(130%)',
                      border: '1px solid rgba(50, 87, 213, 0.6)',
                      boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.2), 0 4px 12px rgba(50, 87, 213, 0.4)',
                      backgroundImage: `
                        radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
                        radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.08) 0%, transparent 50%),
                        radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.05) 0%, transparent 50%),
                        linear-gradient(135deg, rgba(50, 87, 213, 0.75) 0%, rgba(40, 70, 180, 0.7) 100%)
                      `,
                      filter: 'contrast(1.05) brightness(1.02)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(135deg, rgba(50, 87, 213, 0.85) 0%, rgba(40, 70, 180, 0.8) 100%)'
                      e.currentTarget.style.backgroundImage = `
                        radial-gradient(circle at 25% 75%, rgba(255, 255, 255, 0.12) 0%, transparent 50%),
                        radial-gradient(circle at 75% 25%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
                        radial-gradient(circle at 45% 35%, rgba(255, 255, 255, 0.07) 0%, transparent 50%),
                        linear-gradient(135deg, rgba(50, 87, 213, 0.85) 0%, rgba(40, 70, 180, 0.8) 100%)
                      `
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(135deg, rgba(50, 87, 213, 0.75) 0%, rgba(40, 70, 180, 0.7) 100%)'
                      e.currentTarget.style.backgroundImage = `
                        radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
                        radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.08) 0%, transparent 50%),
                        radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.05) 0%, transparent 50%),
                        linear-gradient(135deg, rgba(50, 87, 213, 0.75) 0%, rgba(40, 70, 180, 0.7) 100%)
                      `
                    }}
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              {/* 🎯 CTA Button */}
              <div className="hidden lg:flex items-center gap-4">
                <Button
                  onClick={() => {
                    // TODO: Aprire modale TidyCal o scroll a contact
                    scrollToSection("#contact", "contact")
                  }}
                  className="px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-lg font-bold text-white relative overflow-hidden uppercase tracking-wide text-sm"
                  style={{
                    background: 'linear-gradient(135deg, rgba(234, 88, 12, 0.95) 0%, rgba(194, 65, 12, 0.9) 100%)',
                    backdropFilter: 'blur(20px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                    border: '1px solid rgba(234, 88, 12, 0.8)',
                    boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.2), 0 6px 18px rgba(234, 88, 12, 0.6)',
                    backgroundImage: `
                      radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.15) 0%, transparent 50%),
                      radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
                      linear-gradient(135deg, rgba(234, 88, 12, 0.95) 0%, rgba(194, 65, 12, 0.9) 100%)
                    `,
                    filter: 'contrast(1.05) brightness(1.03)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(234, 88, 12, 1) 0%, rgba(194, 65, 12, 0.95) 100%)'
                    e.currentTarget.style.transform = 'scale(1.05)'
                    e.currentTarget.style.boxShadow = 'inset 0 2px 0 rgba(255, 255, 255, 0.3), 0 8px 24px rgba(234, 88, 12, 0.7)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(234, 88, 12, 0.95) 0%, rgba(194, 65, 12, 0.9) 100%)'
                    e.currentTarget.style.transform = 'scale(1)'
                    e.currentTarget.style.boxShadow = 'inset 0 2px 0 rgba(255, 255, 255, 0.2), 0 6px 18px rgba(234, 88, 12, 0.6)'
                  }}
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  {dict.common.bookNow}
                </Button>
              </div>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-md text-foreground/90 hover:text-foreground hover:bg-white/20 transition-all duration-300"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div 
              className="lg:hidden border-t border-white/20 rounded-b-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
                backdropFilter: 'blur(20px) saturate(180%)',
                WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              }}
            >
              <div className="px-4 py-4">
                <div className="flex flex-col space-y-2">
                  {navigationItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.href, item.id)}
                      className="text-left px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 text-white font-semibold shadow-md relative overflow-hidden"
                      style={{
                        background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.75) 0%, rgba(40, 70, 180, 0.7) 100%)',
                        backdropFilter: 'blur(20px) saturate(180%)',
                        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                        border: '1px solid rgba(50, 87, 213, 0.6)',
                        boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.2), 0 4px 12px rgba(50, 87, 213, 0.4)',
                        backgroundImage: `
                          radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
                          radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.08) 0%, transparent 50%),
                          linear-gradient(135deg, rgba(50, 87, 213, 0.75) 0%, rgba(40, 70, 180, 0.7) 100%)
                        `,
                        filter: 'contrast(1.05) brightness(1.02)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(50, 87, 213, 0.85) 0%, rgba(40, 70, 180, 0.8) 100%)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(50, 87, 213, 0.75) 0%, rgba(40, 70, 180, 0.7) 100%)'
                      }}
                    >
                      {item.name}
                    </button>
                  ))}
                  <div className="pt-4 border-t border-white/30 space-y-3">
                    <div className="flex justify-center">
                      <LanguageSwitcher currentLang={lang} />
                    </div>
                    <Button
                      onClick={() => {
                        // TODO: Aprire TidyCal
                        scrollToSection("#contact", "contact")
                      }}
                      className="w-full py-3 rounded-lg font-bold uppercase tracking-wide text-white relative overflow-hidden text-sm"
                      style={{
                        background: 'linear-gradient(135deg, rgba(234, 88, 12, 0.95) 0%, rgba(194, 65, 12, 0.9) 100%)',
                        backdropFilter: 'blur(20px) saturate(180%)',
                        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                        border: '1px solid rgba(234, 88, 12, 0.8)',
                        boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.2), 0 4px 12px rgba(234, 88, 12, 0.6)',
                        backgroundImage: `
                          radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.15) 0%, transparent 50%),
                          radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
                          linear-gradient(135deg, rgba(234, 88, 12, 0.95) 0%, rgba(194, 65, 12, 0.9) 100%)
                        `
                      }}
                    >
                      <Calendar className="w-5 h-5 mr-2 inline" />
                      {dict.common.bookVisit}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  )
}