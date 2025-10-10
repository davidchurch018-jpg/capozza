# 🌐 Guida Implementazione Multilingua (IT/EN)

**Status**: ✅ Struttura Base Completata | 🔄 Componenti da Aggiornare

---

## 📁 STRUTTURA CREATA

### File i18n Pronti
- ✅ `i18n/config.ts` - Configurazione locale (it, en)
- ✅ `i18n/get-dictionary.ts` - Utility per caricare traduzioni
- ✅ `i18n/locales/it.json` - Dizionario italiano completo
- ✅ `i18n/locales/en.json` - Dizionario inglese completo
- ✅ `middleware.ts` - Routing automatico /it e /en
- ✅ `app/[lang]/layout.tsx` - Layout con dynamic lang param
- ✅ `app/[lang]/page.tsx` - Homepage con dict injection
- ✅ `components/language-switcher.tsx` - Componente switch IT/EN

---

## 🔧 COME AGGIORNARE I COMPONENTI

### Template Base per Ogni Componente

**PRIMA** (hardcoded):
\`\`\`tsx
export function Hero() {
  return (
    <div>
      <h1>Dr. Luciano Capozza</h1>
      <p>Odontoiatria di eccellenza dal 1995</p>
      <button>Prenota Ora</button>
    </div>
  )
}
\`\`\`

**DOPO** (con traduzioni):
\`\`\`tsx
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/get-dictionary"

export function Hero({ 
  lang, 
  dict 
}: { 
  lang: Locale
  dict: Dictionary 
}) {
  return (
    <div>
      <h1>{dict.hero.title}</h1>
      <p>{dict.hero.subtitle}</p>
      <button>{dict.common.bookNow}</button>
    </div>
  )
}
\`\`\`

---

## 📝 COMPONENTI DA AGGIORNARE

### 1. Hero Component
**File**: `components/hero.tsx`

**Stringhe da sostituire**:
```tsx
// Badge
"Odontoiatria di Eccellenza" → {dict.hero.badge}

// Title
"Dr. Luciano Capozza" → {dict.hero.title}

// Subtitle
"Odontoiatria di eccellenza dal 1995 • Lecce" → {dict.hero.subtitle}

// CTAs
"Prenota Ora" → {dict.common.bookNow}
"Scopri i Servizi" → {dict.common.discoverServices}

// Trust Indicators
"30+ Anni di Eccellenza" → {dict.hero.trustYears}
"5000+ Famiglie Felici" → {dict.hero.trustFamilies}
"Tecnologia Avanzata" → {dict.hero.trustTech}

// Scroll
"Scroll" → {dict.common.scroll}
```

---

### 2. Navigation Component
**File**: `components/navigation-glass.tsx`

**Aggiungi Language Switcher**:
```tsx
import { LanguageSwitcher } from "./language-switcher"

export function NavigationGlass({ lang, dict }: { lang: Locale, dict: Dictionary }) {
  return (
    <nav>
      {/* ...existing menu items... */}
      <div className="ml-auto flex items-center gap-4">
        <LanguageSwitcher currentLang={lang} />
        <button>{dict.common.bookNow}</button>
      </div>
    </nav>
  )
}
```

**Menu Items**:
```tsx
{dict.navigation.home}
{dict.navigation.about}
{dict.navigation.services}
{dict.navigation.testimonials}
{dict.navigation.gallery}
{dict.navigation.contact}
```

---

### 3. About Component
**File**: `components/about.tsx`

**Stringhe**:
```tsx
{dict.about.badge}
{dict.about.title}
{dict.about.subtitle}
{dict.about.experienceBadge}
{dict.about.experienceText}
{dict.about.bio}
{dict.about.philosophyTitle}
{dict.about.philosophyDesc}
{dict.about.approachTitle}
{dict.about.approachDesc}
{dict.about.valuesTitle}
{dict.about.valueExcellence}
{dict.about.valueExcellenceDesc}
{dict.about.valueInnovation}
{dict.about.valueInnovationDesc}
{dict.about.valueCare}
{dict.about.valueCareDesc}
```

---

### 4. FamilyValues Component
**File**: `components/family-values.tsx`

**Stringhe**:
```tsx
{dict.familyValues.badge}
{dict.familyValues.title}
{dict.familyValues.subtitle}
{dict.familyValues.feelAtHome}
{dict.familyValues.feelAtHomeDesc}
{dict.familyValues.familyFirst}
{dict.familyValues.familyFirstDesc}
{dict.familyValues.premiumCare}
{dict.familyValues.premiumCareDesc}
{dict.familyValues.holisticWellness}
{dict.familyValues.holisticWellnessDesc}
```

---

### 5. Services Component
**File**: `components/services.tsx`

**Stringhe**:
```tsx
{dict.services.badge}
{dict.services.title}
{dict.services.subtitle}

// Per ogni servizio:
{dict.services.implantology}
{dict.services.implantologyDesc}
{dict.services.orthodontics}
{dict.services.orthodonticsDesc}
{dict.services.aesthetics}
{dict.services.aestheticsDesc}
{dict.services.prosthetics}
{dict.services.prostheticsDesc}
{dict.services.prevention}
{dict.services.preventionDesc}
{dict.services.pediatrics}
{dict.services.pediatricsDesc}

// CTA Button
{dict.common.discover}
```

---

### 6. Gallery Component
**File**: `components/gallery.tsx`

**Stringhe**:
```tsx
{dict.gallery.badge}
{dict.gallery.title}
{dict.gallery.subtitle}
{dict.gallery.viewMore}
```

---

### 7. Testimonials Component
**File**: `components/testimonials.tsx`

**Stringhe**:
```tsx
{dict.testimonials.badge}
{dict.testimonials.title}
{dict.testimonials.subtitle}
```

---

### 8. Trust Signals Component
**File**: `components/trust-signals.tsx`

**Stringhe**:
```tsx
{dict.trustSignals.googleReviews}
{dict.trustSignals.since1995}
{dict.trustSignals.servingLocation}
{dict.trustSignals.stat1Title}
{dict.trustSignals.stat2Title}
{dict.trustSignals.stat3Title}
{dict.trustSignals.emergencyTitle}
{dict.trustSignals.emergencyDesc}
{dict.trustSignals.callNow}
{dict.trustSignals.scheduleTitle}
{dict.trustSignals.scheduleDesc}
{dict.common.bookNow}
```

---

### 9. Contact Component
**File**: `components/contact.tsx`

**Stringhe**:
```tsx
{dict.contact.badge}
{dict.contact.title}
{dict.contact.subtitle}
{dict.contact.formName}
{dict.contact.formEmail}
{dict.contact.formPhone}
{dict.contact.formMessage}
{dict.contact.formMessagePlaceholder}
{dict.contact.formSubmit}
{dict.contact.infoTitle}
{dict.common.phone}
{dict.common.email}
{dict.common.address}
{dict.contact.hoursTitle}
{dict.contact.hoursWeekdays}
{dict.contact.hoursWeekdaysTime}
{dict.contact.hoursSaturday}
{dict.contact.hoursSaturdayTime}
{dict.contact.hoursSunday}
{dict.contact.hoursSundayTime}
```

---

### 10. Footer Component
**File**: `components/footer.tsx`

**Stringhe**:
```tsx
{dict.footer.tagline}
{dict.footer.quickLinks}
{dict.navigation.home}
{dict.navigation.about}
{dict.footer.services}
{dict.navigation.contact}
{dict.footer.followUs}
{dict.footer.rights}
{dict.footer.privacy}
{dict.footer.terms}
```

---

### 11. Mobile Sticky CTA Component
**File**: `components/mobile-sticky-cta.tsx`

**Stringhe**:
```tsx
{dict.mobileStickyCta.book}
{dict.mobileStickyCta.bookVisit}
{dict.mobileStickyCta.call}
{dict.mobileStickyCta.whatsapp}
{dict.mobileStickyCta.directions}
```

---

## 🚀 PASSI PER COMPLETARE

### Step 1: Backup Files Vecchi
```bash
# Rinomina i vecchi file per sicurezza
mv app/layout.tsx app/layout.tsx.backup
mv app/page.tsx app/page.tsx.backup
```

### Step 2: Aggiorna Ogni Componente
Per ogni componente nella lista sopra:

1. **Aggiungi Props**:
```tsx
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/get-dictionary"

export function ComponentName({ 
  lang, 
  dict 
}: { 
  lang: Locale
  dict: Dictionary 
}) {
  // ...
}
```

2. **Sostituisci Stringhe Hardcoded**:
   - Trova tutte le stringhe tra `"..."` o `'...'`
   - Sostituisci con `{dict.section.key}`
   - Usa il dizionario JSON come riferimento

3. **Test Compilazione**:
```bash
npm run dev
```

### Step 3: Test Routing
```bash
# Dev server attivo
http://localhost:3000     # Redirect automatico a /it
http://localhost:3000/it  # Versione italiana
http://localhost:3000/en  # Versione inglese
```

### Step 4: Verifica Language Switcher
- Click su 🇮🇹 Italiano → Mostra contenuti IT
- Click su 🇬🇧 English → Mostra contenuti EN
- URL cambia correttamente (/it ↔️ /en)

---

## 🎯 PRIORITÀ COMPONENTI

1. **ALTA** (Visibili above-the-fold):
   - ✅ Hero
   - ✅ Navigation
   - ✅ TrustSignals

2. **MEDIA**:
   - About
   - FamilyValues
   - Services

3. **BASSA**:
   - Gallery
   - Testimonials
   - Contact
   - Footer
   - MobileStickyButton

---

## 🐛 TROUBLESHOOTING

### Errore: "Property 'lang' does not exist"
**Causa**: Componente non aggiornato con props `lang` e `dict`

**Fix**: Aggiungi props al componente:
```tsx
export function Component({ lang, dict }: { lang: Locale, dict: Dictionary }) {
  // ...
}
```

### Errore: "Cannot find module 'server-only'"
**Fix**:
```bash
npm install server-only
```

### Routing non funziona
**Verifica**:
1. `middleware.ts` nella root (non in `/app`)
2. File `app/[lang]/layout.tsx` e `app/[lang]/page.tsx` esistono
3. Nessun conflitto con vecchi `app/layout.tsx` e `app/page.tsx`

---

## 📖 RIFERIMENTI

- **Repository Esempio**: https://github.com/WilliamBardon/next15-multilang-tailwind-typescript
- **Next.js i18n Docs**: https://nextjs.org/docs/app/building-your-application/routing/internationalization
- **Dizionari JSON**: `i18n/locales/it.json` e `i18n/locales/en.json`

---

## ✅ CHECKLIST FINALE

- [ ] Tutti i componenti aggiornati con `lang` e `dict` props
- [ ] Nessun testo hardcoded rimasto
- [ ] Language Switcher visibile in Navigation
- [ ] Routing /it e /en funzionante
- [ ] Metadata SEO aggiornata per entrambe le lingue
- [ ] Test manuale su tutte le pagine (IT e EN)
- [ ] Verifica mobile (Language Switcher responsive)
- [ ] Analytics trackano correttamente la lingua

---

**Stato Attuale**: 🟡 Struttura pronta, componenti da aggiornare uno per uno

**Prossimo Step**: Aggiornare Hero Component come primo esempio
