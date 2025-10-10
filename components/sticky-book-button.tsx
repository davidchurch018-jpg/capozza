"use client"

import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"
import { useEffect, useState } from "react"

export function StickyBookButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility, { passive: true })

    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  return (
    <div
      className={`fixed bottom-4 sm:bottom-6 md:bottom-8 right-4 sm:right-6 md:right-8 z-50 transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16 pointer-events-none"
      }`}
      style={{
        transform: "translate3d(0, 0, 0)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <Button
        size="lg"
        className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-2xl hover:shadow-3xl px-5 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 text-sm sm:text-base md:text-lg font-semibold transition-all duration-500 active:scale-95 touch-manipulation min-h-[56px] whitespace-nowrap"
      >
        <Calendar className="mr-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
        <span className="hidden sm:inline">Join Our Family</span>
        <span className="sm:hidden">Book Now</span>
      </Button>
    </div>
  )
}
