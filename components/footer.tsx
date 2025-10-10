import { Facebook, Instagram, Linkedin } from "lucide-react"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/get-dictionary"

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <footer className="bg-secondary/50 py-10 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col items-center space-y-5 sm:space-y-6">
          {/* Logo */}
          <div className="text-center">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">Luciano Capozza</h3>
            <p className="text-primary font-semibold text-sm sm:text-base">Oral Wellness</p>
          </div>

          {/* Tagline */}
          <p className="text-muted-foreground italic text-center text-sm sm:text-base">{dict.footer.tagline}</p>

          <div className="flex gap-3 sm:gap-4">
            <a
              href="#"
              className="w-11 h-11 sm:w-12 sm:h-12 bg-primary/10 hover:bg-primary hover:text-primary-foreground text-primary rounded-full flex items-center justify-center transition-all duration-300 touch-manipulation"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="#"
              className="w-11 h-11 sm:w-12 sm:h-12 bg-primary/10 hover:bg-primary hover:text-primary-foreground text-primary rounded-full flex items-center justify-center transition-all duration-300 touch-manipulation"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="#"
              className="w-11 h-11 sm:w-12 sm:h-12 bg-primary/10 hover:bg-primary hover:text-primary-foreground text-primary rounded-full flex items-center justify-center transition-all duration-300 touch-manipulation"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center text-xs sm:text-sm text-muted-foreground pt-5 sm:pt-6 border-t border-border w-full">
            <p>© {new Date().getFullYear()} Luciano Capozza Oral Wellness. {dict.footer.rights}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
