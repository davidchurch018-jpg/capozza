"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/get-dictionary"

export function Contact({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    // 🎯 Section spacing: 80px desktop / 48px mobile secondo guida
    <section id="contact" className="py-12 lg:py-20 bg-background overflow-x-hidden">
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
            <p className="text-sm font-bold text-[#3257D5] tracking-wide uppercase">{dict.contact.badge}</p>
          </div>
          <h2 
            className="font-serif font-light text-foreground mb-5 text-balance tracking-tight"
            style={{ fontSize: 'clamp(28pt, 5vw, 32pt)' }}
          >
            {dict.contact.title}
          </h2>
          <p 
            className="text-muted-foreground leading-relaxed text-balance"
            style={{ fontSize: 'clamp(15pt, 2vw, 17pt)' }}
          >
            {dict.contact.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          <div className="space-y-4 sm:space-y-5 lg:space-y-6 order-2 lg:order-1">
            <div 
              className="rounded-xl sm:rounded-2xl p-6 sm:p-7 lg:p-8 border"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)',
                backdropFilter: 'blur(20px) saturate(180%)',
                WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                borderColor: 'rgba(255, 255, 255, 0.2)'
              }}
            >
              <div className="space-y-5 sm:space-y-6 lg:space-y-7">
                <div className="flex items-start gap-3 sm:gap-4 lg:gap-5">
                  <div className="w-9 sm:w-10 lg:w-12 h-9 sm:h-10 lg:h-12 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 sm:w-5 h-4 sm:h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground mb-1 sm:mb-2 text-xs sm:text-sm uppercase tracking-wide">
                      {dict.contact.addressLabel}
                    </p>
                    <p className="text-muted-foreground text-sm sm:text-base lg:text-[15px]">
                      Via Mino Domenico delle Site, 17
                      <br />
                      73100 Lecce LE, Italy
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 lg:gap-5">
                  <div className="w-9 sm:w-10 lg:w-12 h-9 sm:h-10 lg:h-12 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 sm:w-5 h-4 sm:h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground mb-1 sm:mb-2 text-xs sm:text-sm uppercase tracking-wide">
                      {dict.contact.phoneLabel}
                    </p>
                    <a
                      href="tel:0832347847"
                      className="text-muted-foreground text-sm sm:text-base lg:text-[15px] hover:text-primary transition-colors"
                    >
                      0832 347 847
                    </a>
                  </div>
                </div>

                                <div className="flex items-start gap-3 sm:gap-4 lg:gap-5">
                  <div className="w-9 sm:w-10 lg:w-12 h-9 sm:h-10 lg:h-12 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 sm:w-5 h-4 sm:h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground mb-1 sm:mb-2 text-xs sm:text-sm uppercase tracking-wide">
                      {dict.contact.emailLabel}
                    </p>
                    <a
                      href="mailto:studiodontoiatrico.l.capozza@gmail.com"
                      className="text-muted-foreground text-sm sm:text-base lg:text-[15px] hover:text-primary transition-colors break-all"
                    >
                      studiodontoiatrico.l.capozza@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 lg:gap-5">
                  <div className="w-9 sm:w-10 lg:w-12 h-9 sm:h-10 lg:h-12 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 sm:w-5 h-4 sm:h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground mb-1 sm:mb-2 text-xs sm:text-sm uppercase tracking-wide">
                      {dict.contact.hoursLabel}
                    </p>
                    <p className="text-muted-foreground text-sm sm:text-base lg:text-[15px]">
                      {lang === "it" ? "Lun - Ven" : "Mon - Fri"}: 09:00 - 20:00
                      <br />
                      {lang === "it" ? "Sabato" : "Saturday"}: 09:30 - 13:00
                      <br />
                      {lang === "it" ? "Domenica" : "Sunday"}: {lang === "it" ? "Chiuso" : "Closed"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <div className="aspect-video rounded-xl sm:rounded-2xl overflow-hidden border"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)',
                backdropFilter: 'blur(20px) saturate(180%)',
                WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                borderColor: 'rgba(255, 255, 255, 0.2)'
              }}
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3040.7651607925236!2d18.192761676527887!3d40.34755525984593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13442e54f4066055%3A0x3456211fcf206ab6!2sStudio%20Odontoiatrico%20polispecialistico%20dr.%20Luciano%20Capozza!5e0!3m2!1sit!2sit!4v1760128792010!5m2!1sit!2sit" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Studio Odontoiatrico Dr. Luciano Capozza - Lecce"
              />
            </div>
          </div>

          <div 
            className="rounded-xl sm:rounded-2xl p-6 sm:p-7 lg:p-8 border order-1 lg:order-2"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              borderColor: 'rgba(255, 255, 255, 0.2)'
            }}
          >
            <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-light text-foreground mb-5 sm:mb-6 lg:mb-8 tracking-tight">
              {dict.contact.formMessage}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 lg:space-y-6">
              <div>
                <Input
                  type="text"
                  name="name"
                  placeholder={dict.contact.formName}
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="rounded-xl sm:rounded-2xl border border-input focus:border-primary h-12 sm:h-14 text-sm sm:text-[15px] touch-manipulation"
                />
              </div>
              <div>
                <Input
                  type="email"
                  name="email"
                  placeholder={dict.contact.formEmail}
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="rounded-xl sm:rounded-2xl border border-input focus:border-primary h-12 sm:h-14 text-sm sm:text-[15px] touch-manipulation"
                />
              </div>
              <div>
                <Input
                  type="tel"
                  name="phone"
                  placeholder={dict.contact.formPhone}
                  value={formData.phone}
                  onChange={handleChange}
                  className="rounded-xl sm:rounded-2xl border border-input focus:border-primary h-12 sm:h-14 text-sm sm:text-[15px] touch-manipulation"
                />
              </div>
              <div>
                <Textarea
                  name="message"
                  placeholder={dict.contact.formMessagePlaceholder}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="rounded-xl sm:rounded-2xl border border-input focus:border-primary resize-none text-sm sm:text-[15px] touch-manipulation"
                />
              </div>
              {/* 💎 Liquid Glass CTA - Orange per urgenza booking */}
              <button
                type="submit"
                className="group w-full rounded-2xl h-14 text-base font-bold uppercase tracking-wide transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] touch-manipulation border-2"
                style={{
                  background: 'linear-gradient(135deg, rgba(234, 88, 12, 0.95) 0%, rgba(234, 88, 12, 0.85) 100%)',
                  backdropFilter: 'blur(30px)',
                  WebkitBackdropFilter: 'blur(30px)',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  color: '#ffffff',
                  boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.4), 0 12px 40px rgba(234, 88, 12, 0.4)',
                }}
              >
                {dict.contact.formSubmit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
