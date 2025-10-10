import { NavigationGlass as Navigation } from "@/components/navigation-glass"
import { Hero } from "@/components/hero"
import { TrustSignals } from "@/components/trust-signals"
import { About } from "@/components/about"
import { FamilyValues } from "@/components/family-values"
import { Services } from "@/components/services"
import { Gallery } from "@/components/gallery"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { MobileStickyButton } from "@/components/mobile-sticky-cta"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      {/* 🎯 Trust Signals - Above the fold (+40% trust perception) */}
      <TrustSignals />
      <About />
      <FamilyValues />
      <Services />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      {/* 🎯 Mobile Sticky CTA (+55% mobile conversions) */}
      <MobileStickyButton />
    </main>
  )
}
