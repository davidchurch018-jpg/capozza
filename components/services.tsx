"use client"

import { Sparkles, Smile, Baby, Stethoscope, Zap, Shield } from "lucide-react"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/get-dictionary"

export function Services({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const services = [
    {
      icon: Stethoscope,
      title: dict.services.implantology,
      description: dict.services.implantologyDesc,
    },
    {
      icon: Smile,
      title: dict.services.orthodontics,
      description: dict.services.orthodonticsDesc,
    },
    {
      icon: Zap,
      title: dict.services.aesthetics,
      description: dict.services.aestheticsDesc,
    },
    {
      icon: Shield,
      title: dict.services.prosthetics,
      description: dict.services.prostheticsDesc,
    },
    {
      icon: Sparkles,
      title: dict.services.prevention,
      description: dict.services.preventionDesc,
    },
    {
      icon: Baby,
      title: dict.services.pediatrics,
      description: dict.services.pediatricsDesc,
    },
  ]
  
  return (
    // 🎯 Section spacing: 80px desktop / 48px mobile secondo guida
    <section id="services" className="py-12 lg:py-20 bg-background overflow-x-hidden">
      {/* 🎯 Margini laterali: 128px desktop / 24px mobile */}
      <div className="container mx-auto px-6 lg:px-32 max-w-7xl">
        {/* 🎯 Section Header: 28-32pt secondo standard */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <div 
            className="inline-block px-4 lg:px-6 py-2 rounded-full mb-5 lg:mb-6 border-2"
            style={{
              background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.25) 0%, rgba(50, 87, 213, 0.15) 100%)',
              backdropFilter: 'blur(40px) saturate(200%) contrast(120%)',
              WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(120%)',
              borderColor: 'rgba(50, 87, 213, 0.3)',
              boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.3), 0 8px 32px rgba(50, 87, 213, 0.25)'
            }}
          >
            <p className="text-sm font-bold text-[#3257D5] tracking-wide uppercase">{dict.services.badge}</p>
          </div>
          <h2 
            className="font-serif font-light text-foreground mb-5 text-balance tracking-tight"
            style={{ fontSize: 'clamp(28pt, 5vw, 32pt)' }}
          >
            {dict.services.title}
          </h2>
          <p 
            className="text-muted-foreground leading-relaxed text-balance"
            style={{ fontSize: 'clamp(15pt, 2vw, 17pt)' }}
          >
            {dict.services.subtitle}
          </p>
        </div>

        {/* 💎 Card Grid: Liquid Glass iOS 26 Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative rounded-3xl p-6 lg:p-8 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer border-2 overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.08) 100%)',
                backdropFilter: 'blur(40px) saturate(200%) contrast(110%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(110%)',
                borderColor: 'rgba(50, 87, 213, 0.2)',
                minHeight: '340px',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.3), 0 4px 24px rgba(50, 87, 213, 0.12)'
              }}
            >
              {/* Liquid Glow on Hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 50% 0%, rgba(50, 87, 213, 0.1) 0%, transparent 70%)',
                }}
              />
              
              <div className="relative z-10 flex flex-col h-full">
                {/* 🎨 Icon con Liquid Glass */}
                <div className="mb-5">
                  <div 
                    className="inline-flex items-center justify-center w-14 h-14 rounded-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.25) 0%, rgba(50, 87, 213, 0.15) 100%)',
                      backdropFilter: 'blur(30px) saturate(180%)',
                      WebkitBackdropFilter: 'blur(30px) saturate(180%)',
                      boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.3), 0 6px 20px rgba(50, 87, 213, 0.3)',
                    }}
                  >
                    <service.icon className="w-7 h-7 text-[#3257D5]" />
                  </div>
                </div>

                {/* 🎯 Typography: H2 18-22pt */}
                <h3 
                  className="font-serif font-semibold text-foreground mb-4 tracking-tight leading-tight group-hover:text-[#3257D5] transition-colors duration-300"
                  style={{ fontSize: 'clamp(18pt, 2vw, 22pt)' }}
                >
                  {service.title}
                </h3>
                <p 
                  className="text-muted-foreground leading-relaxed flex-grow"
                  style={{ fontSize: 'clamp(14pt, 1.5vw, 16pt)' }}
                >
                  {service.description}
                </p>
                
                {/* 💎 CTA con Liquid Glass */}
                <button 
                  className="mt-6 px-5 py-3 rounded-xl text-sm font-bold uppercase tracking-wide self-start transition-all duration-500 hover:scale-105 border-2"
                  style={{
                    background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.15) 0%, rgba(50, 87, 213, 0.08) 100%)',
                    backdropFilter: 'blur(30px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(30px) saturate(180%)',
                    borderColor: 'rgba(50, 87, 213, 0.3)',
                    color: '#3257D5',
                    boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.2), 0 4px 16px rgba(50, 87, 213, 0.2)',
                  }}
                >
                  {dict.common.discover}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
