#!/usr/bin/env node

/**
 * 🎨 Script per sostituire colori hardcoded con CSS variables
 * 
 * USAGE:
 *   node scripts/update-colors.js
 * 
 * Questo script trova tutti i colori hardcoded nei file .tsx
 * e li sostituisce con le CSS variables centralizzate
 */

const fs = require('fs')
const path = require('path')
const glob = require('glob')

// Mappatura colori hardcoded → CSS variables
const colorReplacements = [
  // BLU PRINCIPALE
  { find: /#3257D5/g, replace: 'var(--brand-primary)', desc: 'Blu primario' },
  { find: /text-\[#3257D5\]/g, replace: 'text-[var(--brand-primary)]', desc: 'Testo blu' },
  { find: /bg-\[#3257D5\]/g, replace: 'bg-[var(--brand-primary)]', desc: 'Background blu' },
  { find: /border-\[#3257D5\]/g, replace: 'border-[var(--brand-primary)]', desc: 'Bordo blu' },
  
  // BLU SCURO
  { find: /#2845B4/g, replace: 'var(--brand-primary-dark)', desc: 'Blu scuro' },
  { find: /40, 70, 180/g, replace: 'var(--brand-primary-dark-rgb)', desc: 'Blu scuro RGB' },
  
  // BLU RGB
  { find: /50, 87, 213/g, replace: 'var(--brand-primary-rgb)', desc: 'Blu RGB' },
  
  // ARANCIONE CTA
  { find: /#EA580C/g, replace: 'var(--brand-accent)', desc: 'Arancione' },
  { find: /bg-\[#EA580C\]/g, replace: 'bg-[var(--brand-accent)]', desc: 'Background arancione' },
  { find: /234, 88, 12/g, replace: 'var(--brand-accent-rgb)', desc: 'Arancione RGB' },
  
  // ARANCIONE SCURO
  { find: /#C2410C/g, replace: 'var(--brand-accent-dark)', desc: 'Arancione scuro' },
  { find: /194, 65, 12/g, replace: 'var(--brand-accent-dark-rgb)', desc: 'Arancione scuro RGB' },
  
  // VERDE SUCCESSO  
  { find: /#059669/g, replace: 'var(--brand-success)', desc: 'Verde' },
  { find: /bg-\[#059669\]/g, replace: 'bg-[var(--brand-success)]', desc: 'Background verde' },
  { find: /5, 150, 105/g, replace: 'var(--brand-success-rgb)', desc: 'Verde RGB' },
]

// Pattern glob per i file da processare
const patterns = [
  'components/**/*.tsx',
  'app/**/*.tsx',
]

let totalReplacements = 0
let filesModified = 0

console.log('🎨 Inizio sostituzione colori hardcoded...\n')

patterns.forEach(pattern => {
  const files = glob.sync(pattern, { cwd: process.cwd() })
  
  files.forEach(file => {
    const filePath = path.join(process.cwd(), file)
    let content = fs.readFileSync(filePath, 'utf8')
    let fileModified = false
    let fileReplacements = 0
    
    colorReplacements.forEach(({ find, replace, desc }) => {
      const matches = content.match(find)
      if (matches) {
        content = content.replace(find, replace)
        fileReplacements += matches.length
        fileModified = true
        console.log(`   ✓ ${desc}: ${matches.length}x in ${file}`)
      }
    })
    
    if (fileModified) {
      fs.writeFileSync(filePath, content, 'utf8')
      filesModified++
      totalReplacements += fileReplacements
      console.log(`   📝 File aggiornato: ${file} (${fileReplacements} sostituzioni)\n`)
    }
  })
})

console.log('━'.repeat(60))
console.log(`✅ COMPLETATO!`)
console.log(`   ${filesModified} file modificati`)
console.log(`   ${totalReplacements} sostituzioni totali`)
console.log('━'.repeat(60))
console.log('\n💡 Prossimi passi:')
console.log('   1. Verifica i cambiamenti: git diff')
console.log('   2. Testa il sito localmente')
console.log('   3. Commit: git commit -am "refactor: centralize color management"')
