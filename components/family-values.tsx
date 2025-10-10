"use client"

import { Home, Shield, Sparkles, Users } from "lucide-react"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/get-dictionary"

export function FamilyValues({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const values = [
    {
      icon: Home,
      title: dict.familyValues.feelAtHome,
      description: dict.familyValues.feelAtHomeDesc,
    },
    {
      icon: Users,
      title: dict.familyValues.familyFirst,
      description: dict.familyValues.familyFirstDesc,
    },
    {
      icon: Shield,
      title: dict.familyValues.premiumCare,
      description: dict.familyValues.premiumCareDesc,
    },
    {
      icon: Sparkles,
      title: dict.familyValues.holisticWellness,
      description: dict.familyValues.holisticWellnessDesc,
    },
  ]
  
  return (
    <section id="values" className="py-16 sm:py-20 md:py-24 lg:py-32 bg-background overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 lg:mb-20">
          {/* 💎 Liquid Glass Badge */}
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
            <p className="text-sm font-bold text-[#3257D5] tracking-wide uppercase">{dict.familyValues.badge}</p>
          </div>
          
          {/* 🎯 Typography: 28-32pt secondo guida */}
          <h2 
            className="font-serif font-light text-foreground mb-5 lg:mb-6 text-balance tracking-tight"
            style={{ fontSize: 'clamp(28pt, 5vw, 32pt)' }}
          >
            {dict.familyValues.title}
          </h2>
          <p 
            className="text-muted-foreground leading-relaxed text-balance"
            style={{ fontSize: 'clamp(15pt, 2vw, 17pt)' }}
          >
            {dict.familyValues.subtitle}
          </p>
        </div>

        {/* 💎 Values Cards con Liquid Glass iOS 26 */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {values.map((value, index) => (
            <div
              key={index}
              className="group relative rounded-3xl p-6 sm:p-7 lg:p-8 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer border-2 overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.12) 100%)',
                backdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                borderColor: 'rgba(50, 87, 213, 0.2)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.35), 0 4px 20px rgba(50, 87, 213, 0.1)'
              }}
            >
              {/* Liquid Glow on Hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                style={{
                  background: 'radial-gradient(circle at 50% 0%, rgba(50, 87, 213, 0.1) 0%, transparent 70%)',
                }}
              />
              
              <div className="relative z-10">
                {/* 🎨 Icon Container Blu Medico */}
                <div className="mb-5 lg:mb-6">
                  <div 
                    className="flex items-center justify-center w-14 h-14 lg:w-16 lg:h-16 rounded-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.25) 0%, rgba(50, 87, 213, 0.15) 100%)',
                      backdropFilter: 'blur(30px) saturate(180%)',
                      WebkitBackdropFilter: 'blur(30px) saturate(180%)',
                      boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.3), 0 6px 20px rgba(50, 87, 213, 0.3)',
                      border: '2px solid rgba(50, 87, 213, 0.25)'
                    }}
                  >
                    <value.icon className="w-6 h-6 lg:w-7 lg:h-7 text-[#3257D5]" />
                  </div>
                </div>
                
                {/* Typography ottimizzata */}
                <h3 
                  className="font-serif font-semibold text-foreground mb-3 sm:mb-4 tracking-tight group-hover:text-[#3257D5] transition-colors duration-300"
                  style={{ fontSize: 'clamp(18pt, 2vw, 20pt)' }}
                >
                  {value.title}
                </h3>
                <p 
                  className="text-muted-foreground leading-relaxed"
                  style={{ fontSize: 'clamp(14pt, 1.5vw, 15pt)' }}
                >
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
