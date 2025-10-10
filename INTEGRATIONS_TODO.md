# 🔧 INTEGRAZIONI API & CONFIGURAZIONI

## 📊 **GOOGLE REVIEWS API**

### Setup Google Places API
```typescript
// File: lib/google-reviews.ts (da creare)

const GOOGLE_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY
const PLACE_ID = process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID

export async function fetchGoogleReviews() {
  const response = await fetch(
    `https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}&fields=rating,user_ratings_total,reviews&key=${GOOGLE_API_KEY}`
  )
  return response.json()
}
```

### Environment Variables (.env.local)
```bash
NEXT_PUBLIC_GOOGLE_PLACES_API_KEY=your_api_key_here
NEXT_PUBLIC_GOOGLE_PLACE_ID=your_place_id_here
```

### Come Ottenere:
1. **API Key**: https://console.cloud.google.com/apis/credentials
2. **Place ID**: https://developers.google.com/maps/documentation/places/web-service/place-id

---

## 📅 **TIDYCAL BOOKING INTEGRATION**

### Opzione 1: Iframe Embed
```typescript
// components/booking-modal.tsx
<iframe
  src="https://tidycal.com/YOUR_USERNAME/appointment"
  width="100%"
  height="600px"
  frameBorder="0"
/>
```

### Opzione 2: Redirect Link
```typescript
const TIDYCAL_URL = "https://tidycal.com/YOUR_USERNAME/appointment"

<Button onClick={() => window.open(TIDYCAL_URL, '_blank')}>
  Prenota Ora
</Button>
```

### Environment Variables
```bash
NEXT_PUBLIC_TIDYCAL_URL=https://tidycal.com/YOUR_USERNAME/appointment
```

### Setup TidyCal:
1. Crea account: https://tidycal.com
2. Configura disponibilità
3. Ottieni link pubblico booking

---

## 📞 **WHATSAPP BUSINESS**

### Click-to-Chat Link
```typescript
const WHATSAPP_NUMBER = "393123456789" // Formato internazionale senza +
const WHATSAPP_MESSAGE = encodeURIComponent("Ciao! Vorrei prenotare una visita.")

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`
```

### Floating WhatsApp Button (componente da creare)
```typescript
// components/whatsapp-float.tsx
<a 
  href={whatsappLink}
  className="fixed bottom-24 right-6 z-40 w-14 h-14 bg-green-500 rounded-full shadow-2xl"
  target="_blank"
  rel="noopener noreferrer"
>
  <WhatsAppIcon />
</a>
```

### Environment Variables
```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=393123456789
```

---

## 📈 **ANALYTICS & TRACKING**

### Google Analytics 4
```bash
# .env.local
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Hotjar (Heatmaps)
```bash
NEXT_PUBLIC_HOTJAR_ID=your_hotjar_id
```

### Facebook Pixel
```bash
NEXT_PUBLIC_FB_PIXEL_ID=your_pixel_id
```

---

## 🎯 **CONVERSION TRACKING EVENTS**

### Eventi da Tracciare:
```typescript
// lib/analytics.ts

export const trackEvent = (eventName: string, params?: object) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, params)
  }
}

// Eventi prioritari:
trackEvent('cta_click', { location: 'header' })
trackEvent('phone_call', { number: '0832347847' })
trackEvent('booking_started', { source: 'mobile_sticky' })
trackEvent('booking_completed', { appointment_type: 'consultation' })
```

---

## 🔐 **SECURITY & PERFORMANCE**

### Content Security Policy (next.config.js)
```javascript
const securityHeaders = [
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  }
]
```

### Image Optimization (già configurato)
- Next.js Image component ✅
- WebP conversion automatica ✅
- Lazy loading ✅

---

## ✅ **TODO CHECKLIST INTEGRAZIONI**

### **Immediate (Settimana 1):**
- [ ] Google Places API Key
- [ ] Google Place ID studio
- [ ] TidyCal account setup
- [ ] TidyCal public booking URL
- [ ] WhatsApp Business number

### **Settimana 2:**
- [ ] Google Analytics 4 setup
- [ ] Conversion tracking events
- [ ] Facebook Pixel (opzionale)
- [ ] Hotjar heatmaps (opzionale)

### **Ottimizzazioni Future:**
- [ ] Schema.org markup (SEO locale)
- [ ] Google My Business sync
- [ ] Reviews widget auto-update
- [ ] Email notifications integrazione

---

## 📞 **CONTATTI ATTUALI**

Telefono: **0832 347847** ✅

**Da Fornire:**
- WhatsApp Business number
- Email contatto principale  
- Orari apertura studio (per booking)
- Link social (Facebook, Instagram)

---

## 🚀 **DEPLOYMENT**

Una volta fornite le configurazioni, il deploy su Vercel richiederà:

```bash
# Vercel Environment Variables
NEXT_PUBLIC_GOOGLE_PLACES_API_KEY=xxx
NEXT_PUBLIC_GOOGLE_PLACE_ID=xxx
NEXT_PUBLIC_TIDYCAL_URL=xxx
NEXT_PUBLIC_WHATSAPP_NUMBER=xxx
NEXT_PUBLIC_GA_ID=xxx
```

**Tutto pronto per l'integrazione quando avrai i dati!** 🎯
