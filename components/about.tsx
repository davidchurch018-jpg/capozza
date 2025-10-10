"use client"

import { Heart, Award, Users, Stethoscope } from "lucide-react"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/get-dictionary"

export function About({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    // 🎯 Section spacing: 80px desktop / 48px mobile secondo guida
    <section id="about" className="py-12 lg:py-20 bg-gradient-to-b from-background to-slate-50/50 overflow-x-hidden">
      {/* 🎯 Margini laterali: 128px desktop / 24px mobile */}
      <div className="container mx-auto px-6 lg:px-32 max-w-6xl">
        
        {/* 1. INTRODUZIONE - Chi è Dr. Capozza */}
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-block px-4 py-2 bg-[#3257D5]/10 rounded-full mb-5">
            <p className="text-sm font-semibold text-[#3257D5] tracking-wide uppercase">{dict.about.badge}</p>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-4 sm:mb-5 lg:mb-6 text-balance tracking-tight">
            {dict.about.title}
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed text-balance max-w-3xl mx-auto">
            {dict.about.subtitle}
          </p>
        </div>

        {/* 2. PRESENTAZIONE PERSONALE - Foto + Credenziali */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          {/* 💎 Main Bio Card con Liquid Glass */}
          <div 
            className="max-w-5xl mx-auto rounded-3xl p-6 lg:p-10 border-2 shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.12) 100%)',
              backdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
              WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
              borderColor: 'rgba(50, 87, 213, 0.25)',
              boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.35), 0 8px 32px rgba(50, 87, 213, 0.15)'
            }}
          >
            <div className="grid md:grid-cols-5 gap-6 lg:gap-10 items-center">
              
              {/* Foto */}
              <div className="md:col-span-2">
                <div className="relative max-w-xs mx-auto">
                  <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-lg border-2 border-primary/20">
                    <img
                      src="/luciano_capozza.jpg"
                      alt="Dr. Luciano Capozza"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  
                  {/* 💎 Badge Esperienza Liquid Glass Verde (Success) */}
                  <div className="absolute -bottom-3 -right-3 lg:-bottom-4 lg:-right-4">
                    <div 
                      className="px-4 py-3 rounded-2xl text-center shadow-xl border-2"
                      style={{
                        background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.95) 0%, rgba(4, 120, 87, 0.90) 100%)',
                        backdropFilter: 'blur(30px)',
                        WebkitBackdropFilter: 'blur(30px)',
                        borderColor: 'rgba(255, 255, 255, 0.3)',
                        boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.3), 0 8px 24px rgba(5, 150, 105, 0.5)'
                      }}
                    >
                      <p className="text-2xl font-bold text-white drop-shadow-md">{dict.about.experienceBadge}</p>
                      <p className="text-xs text-white/95 tracking-wide uppercase font-bold">{dict.about.experienceText}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Info Personali - Dettagliate */}
              <div className="md:col-span-3 text-center md:text-left">
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground mb-2 lg:mb-3">
                  Dr. Luciano Capozza
                </h3>
                {/* 💎 Specializzazione */}
                <p className="text-[#3257D5] font-bold text-base lg:text-lg tracking-wide mb-4 lg:mb-6">
                  {dict.about.subtitle}
                </p>
                
                {/* Bio sintetica */}
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4 lg:mb-6">
                  {dict.about.bio}
                </p>
                
                <div className="space-y-3 lg:space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {/* Formazione */}
                  <div className="p-3 bg-slate-50 rounded-lg border-l-4 border-primary">
                    <p><strong className="text-foreground">{dict.about.educationTitle}:</strong> {dict.about.educationUniversity}</p>
                    <p className="text-sm mt-1">{dict.about.educationDegree} ({dict.about.educationYear}) - {dict.about.educationGrade}</p>
                  </div>
                  
                  {/* Esperienza */}
                  <div className="p-3 bg-slate-50 rounded-lg border-l-4 border-primary">
                    <p><strong className="text-foreground">{dict.about.experienceTitle}:</strong> {dict.about.experienceRole}</p>
                    <p className="text-sm mt-1">{dict.about.experienceCompany}</p>
                    <p className="text-sm">{dict.about.experiencePeriod} · {dict.about.experienceDuration}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2.5 ESPERIENZA PROFESSIONALE DETTAGLIATA */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div 
            className="max-w-5xl mx-auto rounded-3xl p-6 lg:p-8 border-2"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.12) 100%)',
              backdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
              WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
              borderColor: 'rgba(50, 87, 213, 0.25)',
              boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.35), 0 8px 32px rgba(50, 87, 213, 0.15)'
            }}
          >
            <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-medium text-foreground mb-4 lg:mb-6 text-center">
              {dict.about.professionalTitle}
            </h3>
            <p className="text-base lg:text-lg text-muted-foreground leading-relaxed text-center md:text-left">
              {dict.about.professionalDesc}
            </p>
          </div>
        </div>

        {/* 3. FILOSOFIA E APPROCCIO - Compattata */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="text-center mb-8 lg:mb-12">
            <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-medium text-foreground mb-4 lg:mb-6">
              {dict.about.philosophyTitle}
            </h3>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              {dict.about.philosophyDesc}
            </p>
          </div>
          
                    {/* 💎 Philosophy Cards con Liquid Glass */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <div 
              className="group rounded-3xl p-6 lg:p-8 border-2 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.12) 100%)',
                backdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                borderColor: 'rgba(50, 87, 213, 0.2)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.35), 0 4px 20px rgba(50, 87, 213, 0.1)'
              }}
            >
              <div className="flex items-start gap-4 mb-4 lg:mb-6">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6"
                  style={{
                    background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.95) 0%, rgba(40, 70, 180, 0.85) 100%)',
                    boxShadow: '0 6px 20px rgba(50, 87, 213, 0.4)'
                  }}
                >
                  <Stethoscope className="w-7 h-7 text-white" />
                </div>
                <h4 className="font-serif text-xl lg:text-2xl font-semibold text-foreground">{dict.about.approachTitle}</h4>
              </div>
              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                {dict.about.approachDesc}
              </p>
            </div>

            <div 
              className="group rounded-3xl p-6 lg:p-8 border-2 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.12) 100%)',
                backdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                borderColor: 'rgba(50, 87, 213, 0.2)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.35), 0 4px 20px rgba(50, 87, 213, 0.1)'
              }}
            >
              <div className="flex items-start gap-4 mb-4 lg:mb-6">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6"
                  style={{
                    background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.95) 0%, rgba(40, 70, 180, 0.85) 100%)',
                    boxShadow: '0 6px 20px rgba(50, 87, 213, 0.4)'
                  }}
                >
                  <Heart className="w-7 h-7 text-white" />
                </div>
                <h4 className="font-serif text-xl lg:text-2xl font-semibold text-foreground">{dict.about.familyApproach}</h4>
              </div>
              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                {dict.about.familyApproachDesc}
              </p>
            </div>
          </div>
        </div>

        {/* 4. VALORI FONDAMENTALI - Dimensioni Ottimizzate */}
        <div>
          <div className="text-center mb-8 lg:mb-12">
            <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-medium text-foreground mb-4 lg:mb-6">
              {dict.about.valuesTitle}
            </h3>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {dict.about.valuesDesc}
            </p>
          </div>

          {/* 💎 Core Values con Liquid Glass */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div 
              className="group text-center rounded-3xl p-6 lg:p-7 border-2 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.12) 100%)',
                backdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                borderColor: 'rgba(50, 87, 213, 0.2)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.35), 0 4px 20px rgba(50, 87, 213, 0.1)'
              }}
            >
              <div 
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.95) 0%, rgba(40, 70, 180, 0.85) 100%)',
                  boxShadow: '0 6px 20px rgba(50, 87, 213, 0.4)'
                }}
              >
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-serif text-xl lg:text-2xl font-semibold text-foreground mb-4">{dict.about.valueCare}</h4>
              <p className="text-base text-muted-foreground leading-relaxed">
                {dict.about.valueCareDesc}
              </p>
            </div>

            <div 
              className="group text-center rounded-3xl p-6 lg:p-7 border-2 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.12) 100%)',
                backdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                borderColor: 'rgba(50, 87, 213, 0.2)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.35), 0 4px 20px rgba(50, 87, 213, 0.1)'
              }}
            >
              <div 
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.95) 0%, rgba(40, 70, 180, 0.85) 100%)',
                  boxShadow: '0 6px 20px rgba(50, 87, 213, 0.4)'
                }}
              >
                <Award className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-serif text-xl lg:text-2xl font-semibold text-foreground mb-4">{dict.about.valueExcellence}</h4>
              <p className="text-base text-muted-foreground leading-relaxed">
                {dict.about.valueExcellenceDesc}
              </p>
            </div>

            <div 
              className="group text-center rounded-3xl p-6 lg:p-7 border-2 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 sm:col-span-2 lg:col-span-1"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.12) 100%)',
                backdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                borderColor: 'rgba(50, 87, 213, 0.2)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.35), 0 4px 20px rgba(50, 87, 213, 0.1)'
              }}
            >
              <div 
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.95) 0%, rgba(40, 70, 180, 0.85) 100%)',
                  boxShadow: '0 6px 20px rgba(50, 87, 213, 0.4)'
                }}
              >
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-serif text-xl lg:text-2xl font-semibold text-foreground mb-4">{dict.about.valueInnovation}</h4>
              <p className="text-base text-muted-foreground leading-relaxed">
                {dict.about.valueInnovationDesc}
              </p>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  )
}
