"use client"

import { Star, Award, Shield, Calendar, Phone } from "lucide-react"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/get-dictionary"

export function TrustSignals({ lang, dict }: { lang: Locale; dict: Dictionary }) {
// ⚠️ PLACEHOLDER DATA - Da sostituire con dati reali
const PLACEHOLDER_DATA = {
  googleReviews: {
    rating: 4.9,
    count: 247,
    // TODO: Integrare Google Places API quando disponibile la chiave
    apiKey: "YOUR_GOOGLE_PLACES_API_KEY",
    placeId: "YOUR_PLACE_ID"
  },
  establishment: {
    year: 1997, // Anno inizio libera professione
    yearsOfExperience: new Date().getFullYear() - 1997,
    location: "Lecce"
  },
  certifications: [
    {
      name: "Ordine Odontoiatri Lecce",
      // TODO: Fornire logo certificazione
      logo: "/placeholder-cert-ordine.png",
      verified: true
    },
    {
      name: "Specialista Implantologia",
      // TODO: Fornire logo certificazione
      logo: "/placeholder-cert-implantologia.png",
      verified: true
    },
    {
      name: "Protesi Dentaria",
      // TODO: Fornire logo certificazione  
      logo: "/placeholder-cert-protesi.png",
      verified: true
    }
  ],
  stats: {
    patientsServed: "5000+",
    procedures: "15000+",
    successRate: "99%"
  }
}
  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-gradient-to-b from-background to-slate-50/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Trust Bar - Above the fold */}
        <div className="max-w-6xl mx-auto">
          <div 
            className="rounded-xl lg:rounded-2xl p-6 lg:p-8 border-2 shadow-lg"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)',
              backdropFilter: 'blur(30px) saturate(180%)',
              WebkitBackdropFilter: 'blur(30px) saturate(180%)',
              borderColor: 'rgba(50, 87, 213, 0.2)'
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
              
              {/* 1. Google Reviews Badge - +25% conversioni */}
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-[#3257D5] rounded-lg flex items-center justify-center shadow-md">
                    <Star className="w-5 h-5 text-white fill-white" />
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className="w-4 h-4 text-yellow-400 fill-yellow-400" 
                        />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">{dict.trustSignals.googleReviews}</p>
                  </div>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#3257D5]">
                    {PLACEHOLDER_DATA.googleReviews.rating}/5
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {PLACEHOLDER_DATA.googleReviews.count} {dict.trustSignals.reviews}
                  </p>
                </div>
                {/* TODO: Sostituire con widget Google Reviews live quando API pronta */}
              </div>

              {/* 2. "Dal 19XX" Badge - +22% conversioni */}
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="relative">
                  <div 
                    className="w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-lg border-2"
                    style={{
                      background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.95) 0%, rgba(40, 70, 180, 0.90) 100%)',
                      borderColor: 'rgba(50, 87, 213, 0.3)'
                    }}
                  >
                    <p className="text-2xl font-bold text-white">
                      {PLACEHOLDER_DATA.establishment.yearsOfExperience}+
                    </p>
                    <p className="text-xs text-white/90 uppercase tracking-wide">{dict.trustSignals.years}</p>
                  </div>
                  <div className="absolute -top-1 -right-1">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-md">
                      <Shield className="w-3 h-3 text-white" />
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {dict.trustSignals.since1995}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {dict.trustSignals.servingLocation}
                  </p>
                </div>
              </div>

              {/* 3. Certificazioni Badge - +18% conversioni */}
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="flex items-center gap-1">
                  {PLACEHOLDER_DATA.certifications.slice(0, 3).map((cert, index) => (
                    <div 
                      key={index}
                      className="w-10 h-10 bg-white rounded-lg border-2 border-[#3257D5]/20 flex items-center justify-center shadow-sm"
                      title={cert.name}
                    >
                      <Award className="w-5 h-5 text-[#3257D5]" />
                      {/* TODO: Sostituire con immagini logo reali: {cert.logo} */}
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {dict.trustSignals.certified}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {dict.trustSignals.certifications}
                  </p>
                </div>
                {/* TODO: Fornire loghi certificazioni reali */}
              </div>

            </div>

            {/* 💎 Quick Contact Bar con Liquid Glass */}
            <div className="mt-6 pt-6 border-t-2 border-[#3257D5]/20 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="tel:0832347847"
                className="group flex items-center gap-2 px-5 py-3 rounded-xl font-bold uppercase tracking-wide transition-all duration-500 hover:scale-105 border-2"
                style={{
                  background: 'linear-gradient(135deg, rgba(50, 87, 213, 0.15) 0%, rgba(50, 87, 213, 0.08) 100%)',
                  backdropFilter: 'blur(30px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(30px) saturate(180%)',
                  borderColor: 'rgba(50, 87, 213, 0.3)',
                  color: '#3257D5',
                  boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.2), 0 4px 16px rgba(50, 87, 213, 0.2)',
                }}
              >
                <Phone className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                <span className="text-sm">{dict.common.phone}</span>
              </a>
              <button 
                className="group flex items-center gap-2 px-5 py-3 rounded-xl font-bold uppercase tracking-wide transition-all duration-500 hover:scale-105 border-2"
                style={{
                  background: 'linear-gradient(135deg, rgba(234, 88, 12, 0.95) 0%, rgba(234, 88, 12, 0.85) 100%)',
                  backdropFilter: 'blur(30px)',
                  WebkitBackdropFilter: 'blur(30px)',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  color: '#ffffff',
                  boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.4), 0 12px 40px rgba(234, 88, 12, 0.4)',
                }}
                // TODO: Integrare TidyCal quando disponibile URL booking
              >
                <Calendar className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                <span className="text-sm">{dict.trustSignals.book}</span>
              </button>
              {/* TODO: Fornire link TidyCal per integrazione booking */}
            </div>
          </div>

          {/* 💎 Stats Section con Liquid Glass */}
          <div className="mt-8 lg:mt-12 grid grid-cols-3 gap-4 lg:gap-6 text-center">
            <div 
              className="group p-4 rounded-2xl border-2 hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.12) 100%)',
                backdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                borderColor: 'rgba(50, 87, 213, 0.25)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.3), 0 2px 12px rgba(50, 87, 213, 0.1)'
              }}
            >
              <p className="text-2xl lg:text-3xl font-bold text-[#3257D5] group-hover:scale-110 transition-transform duration-300">
                {PLACEHOLDER_DATA.stats.patientsServed}
              </p>
              <p className="text-xs lg:text-sm text-muted-foreground mt-1">
                {dict.trustSignals.patientsServed}
              </p>
            </div>
            <div 
              className="group p-4 rounded-2xl border-2 hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.12) 100%)',
                backdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                borderColor: 'rgba(50, 87, 213, 0.25)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.3), 0 2px 12px rgba(50, 87, 213, 0.1)'
              }}
            >
              <p className="text-2xl lg:text-3xl font-bold text-[#3257D5] group-hover:scale-110 transition-transform duration-300">
                {PLACEHOLDER_DATA.stats.procedures}
              </p>
              <p className="text-xs lg:text-sm text-muted-foreground mt-1">
                {dict.trustSignals.proceduresCompleted}
              </p>
            </div>
            <div 
              className="group p-4 rounded-2xl border-2 hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.12) 100%)',
                backdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%) contrast(115%)',
                borderColor: 'rgba(5, 150, 105, 0.3)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.3), 0 2px 12px rgba(5, 150, 105, 0.15)'
              }}
            >
              <p className="text-2xl lg:text-3xl font-bold text-[#059669] group-hover:scale-110 transition-transform duration-300">
                {PLACEHOLDER_DATA.stats.successRate}
              </p>
              <p className="text-xs lg:text-sm text-muted-foreground mt-1">
                {dict.trustSignals.successRate}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

// TODO CHECKLIST:
// ✅ Struttura trust signals completa
// ⏳ Google Reviews API key (placeholder ready)
// ⏳ Anno fondazione studio esatto
// ⏳ Loghi certificazioni (placeholder-cert-ordine.png, etc.)
// ⏳ TidyCal URL per booking online
// ⏳ WhatsApp Business number (opzionale)
// ⏳ Foto autentiche studio/team per background (opzionale)
