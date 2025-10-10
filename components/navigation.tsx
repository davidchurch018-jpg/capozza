"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Calendar, Menu, X } from "lucide-react"

const navigationItems = [
  { name: "Home", href: "#", id: "home" },
  { name: "About", href: "#about", id: "about" },
  { name: "Values", href: "#values", id: "values" },
  { name: "Services", href: "#services", id: "services" },
  { name: "Gallery", href: "#gallery", id: "gallery" },
  { name: "Testimonials", href: "#testimonials", id: "testimonials" },
  { name: "Contact", href: "#contact", id: "contact" },
]

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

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
      <nav className="fixed top-6 left-6 right-6 z-50">
        <div 
          className="glass-nav max-w-6xl mx-auto rounded-2xl transition-all duration-500 ease-out shadow-2xl border border-white/30"
          style={{
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.15) 100%)',
          }}
        >
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 lg:h-20">
              <div 
                className="flex-shrink-0 cursor-pointer"
                onClick={() => scrollToSection("#", "home")}
              >
                <div className="flex items-center space-x-2">
                  <div className="text-xl lg:text-2xl">🦷</div>
                  <span className="font-serif text-lg lg:text-xl font-medium text-gray-800 drop-shadow-sm font-bold">
                    Dr. Capozza
                  </span>
                </div>
              </div>

              <div className="hidden lg:flex items-center space-x-1">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.href, item.id)}
                    className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 text-gray-800 hover:text-gray-900 hover:bg-white/30 backdrop-blur-sm font-semibold"
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              <div className="hidden lg:flex">
                <Button
                  onClick={() => scrollToSection("#contact", "contact")}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-lg backdrop-blur-sm border-0 font-semibold"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Now
                </Button>
              </div>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-md text-gray-800 hover:text-gray-900 hover:bg-white/30 transition-all duration-300"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div 
              className="lg:hidden border-t border-white/20 rounded-b-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.15) 100%)',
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
                      className="text-left px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 text-gray-800 hover:text-gray-900 hover:bg-white/30 font-semibold"
                    >
                      {item.name}
                    </button>
                  ))}
                  <div className="pt-4 border-t border-white/30">
                    <Button
                      onClick={() => scrollToSection("#contact", "contact")}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium border-0 font-semibold"
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      Book Appointment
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