"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)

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
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.1 },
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
        
        {/* 🦷 DENTINI EMOJI - Comportamento diverso su mobile e desktop */}
        {!isMobile ? (
          // Desktop: Dentini magnetici che seguono il cursore
          <>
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

            {/* 🦷 DENTINI SPECCHIATI LATO DESTRO */}
            <div
              className="absolute transition-all duration-520 ease-out opacity-70"
              style={{
                right: mousePosition.x * 0.1 + 100,
                top: mousePosition.y * 0.1 + 150,
                transform: 'translate3d(0, 0, 0) scaleX(-1)',
                fontSize: '24px'
              }}
            >
              🦷
            </div>
            
            <div
              className="absolute transition-all duration-720 ease-out opacity-60"
              style={{
                right: mousePosition.x * 0.15 + 200,
                top: mousePosition.y * 0.12 + 250,
                transform: 'translate3d(0, 0, 0) scaleX(-1)',
                fontSize: '18px'
              }}
            >
              🦷
            </div>
            
            <div
              className="absolute transition-all duration-620 ease-out opacity-50"
              style={{
                right: mousePosition.x * 0.08 + 300,
                top: mousePosition.y * 0.09 + 180,
                transform: 'translate3d(0, 0, 0) scaleX(-1)',
                fontSize: '22px'
              }}
            >
              🦷
            </div>
            
            <div
              className="absolute transition-all duration-820 ease-out opacity-65"
              style={{
                right: mousePosition.x * 0.12 + 150,
                top: mousePosition.y * 0.11 + 320,
                transform: 'translate3d(0, 0, 0) scaleX(-1)',
                fontSize: '14px'
              }}
            >
              🦷
            </div>
            
            <div
              className="absolute transition-all duration-670 ease-out opacity-55"
              style={{
                right: mousePosition.x * 0.09 + 400,
                top: mousePosition.y * 0.13 + 120,
                transform: 'translate3d(0, 0, 0) scaleX(-1)',
                fontSize: '20px'
              }}
            >
              🦷
            </div>
          </>
        ) : (
          // Mobile: Completamente pulito e professionale - nessun dentino
          null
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
                Odontoiatria di Eccellenza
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
              Dr. Luciano Capozza
            </h1>
            <p
              className={`text-muted-foreground font-light text-balance tracking-wide transition-opacity duration-700 delay-200 px-4 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{
                fontSize: 'clamp(15pt, 2.5vw, 17pt)', // Body 17pt desktop, 15pt mobile
              }}
            >
              Odontoiatria di eccellenza dal 1995 • Lecce
            </p>
          </div>

          <div
            className={`flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 justify-center items-stretch sm:items-center pt-6 sm:pt-8 md:pt-12 px-4 transition-opacity duration-700 delay-300 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* 🔥 CTA Primaria - Liquid Glass Orange */}
            <Button
              size="lg"
              className="group text-sm sm:text-base px-8 py-6 rounded-2xl shadow-2xl hover:shadow-[0_20px_60px_rgba(234,88,12,0.5)] transition-all duration-500 active:scale-95 touch-manipulation min-h-[56px] w-full sm:w-auto font-bold uppercase tracking-wide border-2 border-white/40"
              style={{
                background: 'linear-gradient(135deg, rgba(234, 88, 12, 0.95) 0%, rgba(194, 65, 12, 0.85) 100%)',
                backdropFilter: 'blur(30px) saturate(180%)',
                WebkitBackdropFilter: 'blur(30px) saturate(180%)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.4), 0 12px 40px rgba(234, 88, 12, 0.6)',
                color: 'white',
              }}
            >
              <Calendar className="mr-2 h-5 w-5 flex-shrink-0 transition-transform group-hover:scale-110 group-hover:rotate-12" />
              <span className="whitespace-nowrap">Prenota Ora</span>
            </Button>
            
            {/* 💎 CTA Secondaria - Liquid Glass Blu */}
            <Button
              size="lg"
              className="group text-sm sm:text-base px-8 py-6 rounded-2xl transition-all duration-500 active:scale-95 touch-manipulation min-h-[56px] w-full sm:w-auto font-semibold border-2"
              style={{
                background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.15) 0%, rgba(50, 87, 213, 0.08) 100%)',
                backdropFilter: 'blur(40px) saturate(200%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%)',
                borderColor: 'rgba(50, 87, 213, 0.3)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.2), 0 8px 24px rgba(50, 87, 213, 0.2)',
                color: '#3257D5',
              }}
            >
              <span className="whitespace-nowrap">Scopri i Servizi</span>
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
              <span className="whitespace-nowrap">30+ Anni di Eccellenza</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-foreground/80 font-medium">
              <div className="w-2 h-2 bg-[#059669] rounded-full flex-shrink-0 shadow-lg shadow-[#059669]/50" />
              <span className="whitespace-nowrap">5000+ Famiglie Felici</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-foreground/80 font-medium">
              <div className="w-2 h-2 bg-[#3257D5] rounded-full flex-shrink-0 shadow-lg shadow-[#3257D5]/50" />
              <span className="whitespace-nowrap">Tecnologia Avanzata</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 sm:bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-10 hidden sm:flex">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <div className="w-[2px] h-10 sm:h-12 bg-gradient-to-b from-transparent via-primary to-transparent" />
          <p className="text-xs text-muted-foreground tracking-widest uppercase">Scroll</p>
        </div>
      </div>
    </section>
  )
}
