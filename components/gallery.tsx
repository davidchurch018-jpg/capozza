"use client"

import { useEffect, useRef, useState } from "react"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/get-dictionary"

export function Gallery({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

const images = [
  // ✅ Foto Reali dello Studio
  {
    src: "/sala_accoglienza.jpg",
    alt: lang === "it" ? "Reception e Sala d'Attesa" : "Reception and Waiting Area",
  },
  {
    src: "/sala_trattamenti.jpg",
    alt: lang === "it" ? "Sala Trattamenti Moderna" : "Modern Treatment Room",
  },
  {
    src: "/sala_sterilizzazzione.jpg",
    alt: lang === "it" ? "Area Sterilizzazione Professionale" : "Professional Sterilization Area",
  },
  
  // 🔮 Placeholder - Da aggiungere in futuro
  /* {
    src: "/team-group.jpg",
    alt: lang === "it" ? "Il Nostro Team" : "Our Team",
  },
  {
    src: "/studio-sala-trattamento.jpg",
    alt: lang === "it" ? "Consultazione Personalizzata" : "Personalized Consultation",
  },
  {
    src: "/studio-reception.jpg",
    alt: lang === "it" ? "Tecnologia Avanzata" : "Advanced Technology",
  }, */
]
  return (
    // 🎯 Section spacing: 80px desktop / 48px mobile secondo guida
    <section id="gallery" className="py-12 lg:py-20 bg-background overflow-x-hidden">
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
            <p className="text-sm font-bold text-[#3257D5] tracking-wide uppercase">{dict.gallery.badge}</p>
          </div>
          <h2 
            className="font-serif font-light text-foreground mb-5 text-balance tracking-tight"
            style={{ fontSize: 'clamp(28pt, 5vw, 32pt)' }}
          >
            {dict.gallery.title}
          </h2>
          <p 
            className="text-muted-foreground leading-relaxed text-balance"
            style={{ fontSize: 'clamp(15pt, 2vw, 17pt)' }}
          >
            {dict.gallery.subtitle}
          </p>
        </div>

        {/* 🎯 Gallery Grid: 540x680px Before/After standard (ma qui sono foto studio) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
          {images.map((image, index) => (
            <div
              key={index}
              onClick={() => setSelectedImage(image.src)}
              className="group relative rounded-3xl overflow-hidden cursor-pointer border-2 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              style={{
                aspectRatio: '540/680',
                borderColor: 'rgba(50, 87, 213, 0.25)',
              }}
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110"
              />
              
              {/* 💎 Liquid Glass Overlay Minimal - Solo bordo inferiore */}
              <div 
                className="absolute inset-0 pointer-events-none"
              >
                {/* Glass Content Panel - Bottom Bar */}
                <div 
                  className="absolute bottom-0 left-0 right-0 p-4 transition-all duration-500 transform translate-y-full group-hover:translate-y-0"
                  style={{
                    background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.95) 0%, rgba(40, 70, 180, 0.90) 100%)',
                    backdropFilter: 'blur(40px) saturate(200%)',
                    WebkitBackdropFilter: 'blur(40px) saturate(200%)',
                    borderTop: '2px solid rgba(255, 255, 255, 0.3)',
                    boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.3), 0 -8px 32px rgba(50, 87, 213, 0.6)'
                  }}
                >
                  <p 
                    className="text-white font-bold text-center drop-shadow-lg pointer-events-none"
                    style={{ 
                      fontSize: '18pt',
                      textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)'
                    }}
                  >
                    {image.alt}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* �️ Modal Fullscreen per visualizzare immagine */}
        {selectedImage && (
          <div 
            className="fixed inset-0 flex items-center justify-center p-4 animate-in fade-in duration-300"
            style={{
              background: 'rgba(0, 0, 0, 0.92)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              zIndex: 9999,
            }}
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button
              className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center text-white text-3xl font-light transition-all duration-300 hover:scale-110 active:scale-95"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                zIndex: 10000,
              }}
              onClick={() => setSelectedImage(null)}
              aria-label="Chiudi"
            >
              ×
            </button>
            
            {/* Image Container */}
            <div className="relative max-w-6xl max-h-[90vh] w-full">
              <img
                src={selectedImage}
                alt="Fullscreen view"
                className="w-full h-full object-contain rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
