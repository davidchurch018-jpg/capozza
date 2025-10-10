// 🎨 BRAND COLORS REFERENCE
// Usa questo file per riferimento rapido ai colori del brand

export const brandColors = {
  // Blu Principale
  primary: {
    hex: '#3257D5',
    rgb: '50, 87, 213',
    cssVar: 'var(--brand-primary)',
    usage: 'Badge sezioni, testi in evidenza, icone, puntini trust'
  },
  primaryDark: {
    hex: '#2845B4', 
    rgb: '40, 70, 180',
    cssVar: 'var(--brand-primary-dark)',
    usage: 'Hover states, stati attivi'
  },

  // Arancione CTA
  accent: {
    hex: '#EA580C',
    rgb: '234, 88, 12', 
    cssVar: 'var(--brand-accent)',
    usage: 'Pulsanti "Prenota Ora", CTA principali'
  },
  accentDark: {
    hex: '#C2410C',
    rgb: '194, 65, 12',
    cssVar: 'var(--brand-accent-dark)',
    usage: 'Hover CTA principali'
  },

  // Verde Successo
  success: {
    hex: '#059669',
    rgb: '5, 150, 105',
    cssVar: 'var(--brand-success)',
    usage: 'Indicatori positivi, conferme'
  }
}

// 📝 COME USARE NEI COMPONENTI:

// ✅ MODO CORRETTO (usa CSS variables):
// className="text-[var(--brand-primary)]"
// style={{ color: 'var(--brand-primary)' }}
// style={{ background: `rgba(var(--brand-primary-rgb), 0.15)` }}

// ❌ MODO VECCHIO (hardcoded):
// className="text-[#3257D5]"  
// style={{ color: '#3257D5' }}
// style={{ background: 'rgba(50, 87, 213, 0.15)' }}

// 🎯 PATTERN COMUNI:

export const colorPatterns = {
  // Background con opacità
  primaryBg: (opacity: number) => `rgba(var(--brand-primary-rgb), ${opacity})`,
  accentBg: (opacity: number) => `rgba(var(--brand-accent-rgb), ${opacity})`,
  successBg: (opacity: number) => `rgba(var(--brand-success-rgb), ${opacity})`,

  // Gradienti comuni
  primaryGradient: 'linear-gradient(135deg, rgba(var(--brand-primary-rgb), 0.25) 0%, rgba(var(--brand-primary-rgb), 0.15) 100%)',
  primaryGradientSolid: 'linear-gradient(135deg, rgba(var(--brand-primary-rgb), 0.95) 0%, rgba(var(--brand-primary-dark-rgb), 0.90) 100%)',
  accentGradient: 'linear-gradient(135deg, rgba(var(--brand-accent-rgb), 0.95) 0%, rgba(var(--brand-accent-dark-rgb), 0.85) 100%)',

  // Bordi
  primaryBorder: 'rgba(var(--brand-primary-rgb), 0.3)',
  primaryBorderLight: 'rgba(var(--brand-primary-rgb), 0.2)',

  // Ombre
  primaryShadow: 'rgba(var(--brand-primary-rgb), 0.3)',
  accentShadow: 'rgba(var(--brand-accent-rgb), 0.4)',
}

export default brandColors
