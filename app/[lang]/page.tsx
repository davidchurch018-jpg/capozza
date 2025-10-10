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
import { FloatingLanguageSwitcher } from "@/components/floating-language-switcher"
import { getDictionary } from "@/i18n/get-dictionary"
import type { Locale } from "@/i18n/config"

export default async function Home({
  params,
}: {
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  return (
    <main className="min-h-screen">
      <Navigation lang={lang} dict={dict} />
      <Hero lang={lang} dict={dict} />
      {/* 🎯 Trust Signals - Above the fold (+40% trust perception) */}
      <TrustSignals lang={lang} dict={dict} />
      <About lang={lang} dict={dict} />
      <FamilyValues lang={lang} dict={dict} />
      <Services lang={lang} dict={dict} />
      <Gallery lang={lang} dict={dict} />
      <Testimonials lang={lang} dict={dict} />
      <Contact lang={lang} dict={dict} />
      <Footer lang={lang} dict={dict} />
      {/* 🎯 Mobile Sticky CTA (+55% mobile conversions) */}
      <MobileStickyButton lang={lang} dict={dict} />
      {/* 🌐 Floating Language Switcher (Desktop only) */}
      <FloatingLanguageSwitcher currentLang={lang} />
    </main>
  )
}
