"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/get-dictionary"

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)
  const [showMobileTeeth, setShowMobileTeeth] = useState(false)

  useEffect(() => {
    // Detect if it's a touch device
    const checkIsMobile = () => {
      setIsMobile(window.matchMedia('(hover: none) and (pointer: coarse)').matches)
    }
    
    checkIsMobile()
    window.addEventListener('resize', checkIsMobile)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Scompare non appena inizi a scrollare via dalla hero (threshold più alto)
          setIsVisible(entry.isIntersecting && entry.intersectionRatio > 0.7)
        })
      },
      { threshold: [0, 0.1, 0.3, 0.5, 0.7, 0.9, 1] },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    // Mouse tracking only for non-mobile devices
    const handleMouseMove = (e: MouseEvent) => {
      if (!isMobile && sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        })
      }
    }

    const section = sectionRef.current
    if (section && !isMobile) {
      section.addEventListener('mousemove', handleMouseMove)
    }

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', checkIsMobile)
      if (section) {
        section.removeEventListener('mousemove', handleMouseMove)
      }
    }
  }, [isMobile])

  return (
    <>
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden animate-fade-in"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Pattern Medico Sottile - Professionale & Minimale */}
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 30%, rgba(50, 87, 213, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 80% 70%, rgba(5, 150, 105, 0.2) 0%, transparent 50%)
            `,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/20 to-primary/5" />
        
        {/* 🦷 DENTINI EMOJI - Desktop magnetici, Mobile statici */}
        
        {/* Desktop: Dentini magnetici che seguono il cursore - SOLO DESKTOP */}
        <div className="hidden lg:block">
          <div
            className="absolute transition-all duration-500 ease-out opacity-70"
            style={{
              left: mousePosition.x * 0.1 + 100,
              top: mousePosition.y * 0.1 + 150,
              transform: 'translate3d(0, 0, 0)',
              fontSize: '24px'
            }}
          >
            🦷
          </div>
          
          <div
            className="absolute transition-all duration-700 ease-out opacity-60"
            style={{
              left: mousePosition.x * 0.15 + 200,
              top: mousePosition.y * 0.12 + 250,
              transform: 'translate3d(0, 0, 0)',
              fontSize: '18px'
            }}
          >
            🦷
          </div>
          
          <div
            className="absolute transition-all duration-600 ease-out opacity-50"
            style={{
              left: mousePosition.x * 0.08 + 300,
              top: mousePosition.y * 0.09 + 180,
              transform: 'translate3d(0, 0, 0)',
              fontSize: '22px'
            }}
          >
            🦷
          </div>
          
          <div
            className="absolute transition-all duration-800 ease-out opacity-65"
            style={{
              left: mousePosition.x * 0.12 + 150,
              top: mousePosition.y * 0.11 + 320,
              transform: 'translate3d(0, 0, 0)',
              fontSize: '14px'
            }}
          >
            🦷
          </div>
          
          <div
            className="absolute transition-all duration-650 ease-out opacity-55"
            style={{
              left: mousePosition.x * 0.09 + 400,
              top: mousePosition.y * 0.13 + 120,
              transform: 'translate3d(0, 0, 0)',
              fontSize: '20px'
            }}
          >
            🦷
          </div>
        </div>
        
        {/* Mobile: Dentini statici animati con float - SOLO MOBILE - Easter Egg */}
        {showMobileTeeth && (
          <div className="block lg:hidden">
            {/* LATO SINISTRO - Mobile static */}
            <div className="absolute left-[8%] top-[15%] text-xl opacity-35 animate-[float_6s_ease-in-out_infinite]">
              🦷
            </div>
            <div className="absolute left-[5%] top-[35%] text-lg opacity-30 animate-[float_8s_ease-in-out_infinite_1s]">
              🦷
            </div>
            <div className="absolute left-[10%] top-[55%] text-2xl opacity-25 animate-[float_7s_ease-in-out_infinite_2s]">
              🦷
            </div>
            <div className="absolute left-[6%] top-[75%] text-base opacity-35 animate-[float_9s_ease-in-out_infinite_3s]">
              🦷
            </div>
            
            {/* LATO DESTRO - Mobile static specchiati */}
            <div className="absolute right-[8%] top-[20%] text-xl opacity-35 animate-[float_6.5s_ease-in-out_infinite_0.5s]">
              🦷
            </div>
            <div className="absolute right-[5%] top-[40%] text-lg opacity-30 animate-[float_8.5s_ease-in-out_infinite_1.5s]">
              🦷
            </div>
            <div className="absolute right-[10%] top-[60%] text-2xl opacity-25 animate-[float_7.5s_ease-in-out_infinite_2.5s]">
              🦷
            </div>
            <div className="absolute right-[6%] top-[80%] text-base opacity-35 animate-[float_9.5s_ease-in-out_infinite_3.5s]">
              🦷
            </div>
          </div>
        )}

        
        {/* Sottile glow che segue il cursore */}
        <div
          className="absolute w-32 h-32 rounded-full transition-all duration-300 ease-out"
          style={{
            left: mousePosition.x - 64,
            top: mousePosition.y - 64,
            background: 'radial-gradient(circle, rgba(var(--primary-rgb, 99, 179, 179), 0.1) 0%, transparent 70%)',
            transform: 'translate3d(0, 0, 0)'
          }}
        />
        
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 md:py-32 text-center w-full">
        <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8 md:space-y-12">
          <div className="space-y-3 sm:space-y-4 md:space-y-6">
            {/* 🎨 Badge con Liquid Glass Ultra */}
            <div
              className={`inline-block px-6 py-3 rounded-full mb-4 shadow-2xl border border-white/30 transition-all duration-700 hover:scale-105 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{
                background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.25) 0%, rgba(50, 87, 213, 0.15) 100%)',
                backdropFilter: 'blur(40px) saturate(200%) contrast(120%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(120%)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.3), 0 8px 32px rgba(50, 87, 213, 0.3)',
              }}
            >
              <p className="text-sm font-bold tracking-wide uppercase text-[#3257D5]">
                {dict.hero.badge}
              </p>
            </div>
            {/* 🎯 H1 Optimized: 28-32pt secondo guida UX 2025 */}
            <h1
              className={`font-serif font-light text-foreground leading-[0.95] text-balance tracking-tight transition-opacity duration-700 delay-100 px-4 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{
                fontSize: 'clamp(28pt, 6vw, 32pt)', // Desktop 28-32pt standard
              }}
            >
              {dict.hero.title}
            </h1>
            <p
              className={`text-muted-foreground font-light text-balance tracking-wide transition-opacity duration-700 delay-200 px-4 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{
                fontSize: 'clamp(15pt, 2.5vw, 17pt)', // Body 17pt desktop, 15pt mobile
              }}
            >
              {dict.hero.subtitle}
            </p>
          </div>

          <div
            className={`flex flex-col sm:flex-row gap-6 sm:gap-4 md:gap-6 justify-center items-stretch sm:items-center pt-6 sm:pt-8 md:pt-12 px-4 transition-opacity duration-700 delay-300 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* 🔥 CTA Primaria - Liquid Glass Orange */}
            <Button
              size="lg"
              className="group relative text-sm sm:text-base px-8 py-6 rounded-2xl transition-all duration-500 active:scale-95 touch-manipulation min-h-[56px] w-full sm:w-auto font-bold uppercase tracking-wide border-2 border-white/40 isolate z-10 shadow-none sm:shadow-[0_8px_24px_rgba(234,88,12,0.4)]"
              style={{
                background: 'linear-gradient(135deg, rgba(234, 88, 12, 0.95) 0%, rgba(194, 65, 12, 0.85) 100%)',
                backdropFilter: 'blur(30px) saturate(180%)',
                WebkitBackdropFilter: 'blur(30px) saturate(180%)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.4)',
                color: 'white',
              }}
            >
              <Calendar className="mr-2 h-5 w-5 flex-shrink-0 transition-transform group-hover:scale-110 group-hover:rotate-12" />
              <span className="whitespace-nowrap">{dict.common.bookNow}</span>
            </Button>
            
            {/* 💎 CTA Secondaria - Liquid Glass Blu */}
            <Button
              size="lg"
              className="group relative text-sm sm:text-base px-8 py-6 rounded-2xl transition-all duration-500 active:scale-95 touch-manipulation min-h-[56px] w-full sm:w-auto font-semibold border-2 isolate z-10 shadow-none sm:shadow-[0_8px_24px_rgba(50,87,213,0.2)]"
              style={{
                background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.15) 0%, rgba(50, 87, 213, 0.08) 100%)',
                backdropFilter: 'blur(40px) saturate(200%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%)',
                borderColor: 'rgba(50, 87, 213, 0.3)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.2)',
                color: '#3257D5',
              }}
              onClick={() => {
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
            >
              <span className="whitespace-nowrap">{dict.common.discoverServices}</span>
              <ArrowRight className="ml-2 h-5 w-5 flex-shrink-0 transition-transform group-hover:translate-x-2" />
            </Button>
          </div>

          <div
            className={`pt-8 sm:pt-12 md:pt-16 flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-6 md:gap-12 text-xs sm:text-sm px-4 transition-opacity duration-700 delay-500 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* 💎 Trust Indicators con Liquid Glass */}
            <div className="flex items-center justify-center gap-2 text-foreground/80 font-medium">
              <div className="w-2 h-2 bg-[#3257D5] rounded-full flex-shrink-0 shadow-lg shadow-[#3257D5]/50" />
              <span className="whitespace-nowrap">{dict.hero.trustYears}</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-foreground/80 font-medium">
              <div className="w-2 h-2 bg-[#059669] rounded-full flex-shrink-0 shadow-lg shadow-[#059669]/50" />
              <span className="whitespace-nowrap">{dict.hero.trustFamilies}</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-foreground/80 font-medium">
              <div className="w-2 h-2 bg-[#3257D5] rounded-full flex-shrink-0 shadow-lg shadow-[#3257D5]/50" />
              <span className="whitespace-nowrap">{dict.hero.trustTech}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 sm:bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-10 hidden sm:flex">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <div className="w-[2px] h-10 sm:h-12 bg-gradient-to-b from-transparent via-primary to-transparent" />
          <p className="text-xs text-muted-foreground tracking-widest uppercase">{dict.common.scroll}</p>
        </div>
      </div>
    </section>

    {/* 🎃 Halloween Easter Egg - Global FAB Button - Visible only in Hero */}
    <button
      onClick={() => setShowMobileTeeth(!showMobileTeeth)}
      className="lg:hidden fixed bottom-8 left-4 z-[60] text-4xl transition-all duration-500 hover:scale-110 active:scale-95 bg-white/10 backdrop-blur-md rounded-full w-16 h-16 flex items-center justify-center border-2 border-white/20 shadow-2xl"
      style={{
        filter: showMobileTeeth ? 'grayscale(0) drop-shadow(0 0 12px rgba(255,165,0,0.6))' : 'grayscale(0.3)',
        opacity: isVisible ? (showMobileTeeth ? 1 : 0.5) : 0,
        transform: showMobileTeeth ? 'rotate(360deg)' : 'rotate(0deg)',
        pointerEvents: isVisible ? 'auto' : 'none',
      }}
      aria-label="Toggle teeth animation"
    >
      🎃
    </button>
  </>
  )
}
