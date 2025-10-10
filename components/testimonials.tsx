"use client"

import { Star } from "lucide-react"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/get-dictionary"

export function Testimonials({ lang, dict }: { lang: Locale; dict: Dictionary }) {
const testimonials = [
  {
    name: "Maria Rossi",
    text: "Dr. Capozza and his team made me feel like family from day one. The care and attention to detail are exceptional.",
    rating: 5,
  },
  {
    name: "Giovanni Bianchi", 
    text: "After years of dental anxiety, this clinic changed everything. The atmosphere is so calming and luxurious.",
    rating: 5,
  },
  {
    name: "Sofia Conti",
    text: "The best dental experience I've ever had. Dr. Capozza's holistic approach is remarkable.",
    rating: 5,
  },
  {
    name: "Marco Ferrari",
    text: "Professional excellence combined with a personal touch. The implant procedure was seamless.",
    rating: 5,
  },
  {
    name: "Elena Greco",
    text: "My children actually look forward to their dental appointments! The team is wonderful with kids.",
    rating: 5,
  },
  {
    name: "Antonio Romano",
    text: "Outstanding service from start to finish. The premier dental clinic in Lecce.",
    rating: 5,
  },
]
  return (
    // 🎯 Section spacing: 80px desktop / 48px mobile secondo guida
    <section id="testimonials" className="py-12 lg:py-20 bg-background overflow-x-hidden">
      {/* 🎯 Margini laterali: 128px desktop / 24px mobile */}
      <div className="container mx-auto px-6 lg:px-32 max-w-7xl">
        {/* 🎯 Section Header: 28-32pt standard */}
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
            <p className="text-sm font-bold text-[#3257D5] tracking-wide uppercase">{dict.testimonials.badge}</p>
          </div>
          <h2 
            className="font-serif font-light text-foreground mb-5 text-balance tracking-tight"
            style={{ fontSize: 'clamp(28pt, 5vw, 32pt)' }}
          >
            {dict.testimonials.title}
          </h2>
          <p 
            className="text-muted-foreground leading-relaxed text-balance"
            style={{ fontSize: 'clamp(15pt, 2vw, 17pt)' }}
          >
            {dict.testimonials.subtitle}
          </p>
        </div>

        {/* 💎 Testimonials Grid: Liquid Glass iOS 26 Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative rounded-3xl p-6 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border-2 overflow-hidden cursor-default"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.12) 100%)',
                backdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                borderColor: 'rgba(255, 255, 255, 0.35)',
                minHeight: '280px',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.4), 0 4px 20px rgba(50, 87, 213, 0.1)'
              }}
            >
              {/* Liquid Glow on Hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                style={{
                  background: 'radial-gradient(circle at 50% 100%, rgba(50, 87, 213, 0.08) 0%, transparent 60%)',
                }}
              />
              
              <div className="relative z-10 flex flex-col h-full">
                {/* 🌟 Stars con gerarchia e animazione */}
                <div className="flex gap-1 mb-5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <div
                      key={i}
                      className="transition-transform duration-300 group-hover:scale-110"
                      style={{
                        transitionDelay: `${i * 50}ms`
                      }}
                    >
                      <Star 
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                        style={{
                          filter: 'drop-shadow(0 2px 4px rgba(234, 179, 8, 0.4))'
                        }}
                      />
                    </div>
                  ))}
                </div>
                
                {/* Quote italic */}
                <p 
                  className="text-foreground/80 leading-relaxed mb-6 flex-grow italic"
                  style={{ fontSize: 'clamp(14pt, 1.5vw, 16pt)' }}
                >
                  "{testimonial.text}"
                </p>
                
                {/* Author con accento blu */}
                <div className="pt-4 border-t-2 border-[#3257D5]/20">
                  <p 
                    className="font-semibold text-[#3257D5]"
                    style={{ fontSize: 'clamp(14pt, 1.5vw, 16pt)' }}
                  >
                    — {testimonial.name}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
