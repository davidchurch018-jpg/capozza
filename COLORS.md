# 🎨 Guida alla Gestione Colori

## 📍 Dove Cambiare i Colori

Per modificare la palette colori dell'intero sito, modifica **UN SOLO FILE**:

```
app/globals.css
```

Cerca la sezione **`/* 🎨 BRAND COLORS */`** (circa linea 28-38).

---

## 🎯 Colori Principali

### **1. BLU PRINCIPALE (`--brand-primary`)**
**Valore attuale**: `#3257D5`  
**Usato per**:
- Badge delle sezioni (Chi Siamo, Servizi, Gallery, etc.)
- Testi in evidenza (specializzazioni, titoli certificazioni)
- Icone dei servizi
- Puntini trust indicators nella hero
- Bordi e accent vari
- Background dei pulsanti secondari

**Come cambiare**:
```css
--brand-primary: #TUO_COLORE; /* Es: #4F46E5 per viola */
--brand-primary-dark: #TUO_COLORE_SCURO; /* Versione più scura per hover */
--brand-primary-rgb: R, G, B; /* Es: 79, 70, 229 */
--brand-primary-dark-rgb: R_SCURO, G_SCURO, B_SCURO; /* Es: 67, 56, 202 */
```

---

### **2. ARANCIONE CTA (`--brand-accent`)**
**Valore attuale**: `#EA580C`  
**Usato per**:
- Pulsante "Prenota Ora" (hero + navigazione)
- Pulsante "Prenota Visita" (mobile sticky)
- Pulsanti di prenotazione (trust signals, contact)
- Tutti i CTA principali

**Come cambiare**:
```css
--brand-accent: #TUO_COLORE; /* Es: #DC2626 per rosso */
--brand-accent-dark: #TUO_COLORE_SCURO; /* Versione più scura per hover */
--brand-accent-rgb: R, G, B; /* Es: 220, 38, 38 */
--brand-accent-dark-rgb: R_SCURO, G_SCURO, B_SCURO; /* Es: 185, 28, 28 */
```

---

### **3. VERDE SUCCESSO (`--brand-success`)**
**Valore attuale**: `#059669`  
**Usato per**:
- Indicatore "5000+ Famiglie Felici" nella hero
- Badge "99%" tasso di successo (trust signals)
- Stati di conferma/successo

**Come cambiare**:
```css
--brand-success: #TUO_COLORE; /* Es: #10B981 per verde più chiaro */
--brand-success-rgb: R, G, B; /* Es: 16, 185, 129 */
```

---

## 🔧 Conversione HEX → RGB

Se hai un colore HEX (es: `#3257D5`) e devi trovare i valori RGB:

1. **Online**: Usa [https://www.rapidtables.com/convert/color/hex-to-rgb.html](https://www.rapidtables.com/convert/color/hex-to-rgb.html)
2. **DevTools**:
   - Apri Chrome DevTools
   - Ispeziona un elemento
   - Clicca sul colore → Copia RGB

**Esempio**:
```
#3257D5 = rgb(50, 87, 213)
```

Quindi scrivi:
```css
--brand-primary-rgb: 50, 87, 213;
```

---

## ⚡ Esempio Completo: Cambio Palette

### **Da Blu Medicale a Verde Salute**

**PRIMA (Blu)**:
```css
--brand-primary: #3257D5;
--brand-primary-dark: #2845B4;
--brand-primary-rgb: 50, 87, 213;
--brand-primary-dark-rgb: 40, 70, 180;
```

**DOPO (Verde)**:
```css
--brand-primary: #10B981; /* Verde smeraldo */
--brand-primary-dark: #059669; /* Verde scuro */
--brand-primary-rgb: 16, 185, 129;
--brand-primary-dark-rgb: 5, 150, 105;
```

Salva il file → Il sito si aggiornerà automaticamente! ✨

---

## 🎨 Palette Consigliate per Studi Dentali

### **1. Blu Medicale (ATTUALE)**
```css
--brand-primary: #3257D5; /* Trust, professionalità */
--brand-accent: #EA580C; /* Energia, azione */
```

### **2. Verde Salute**
```css
--brand-primary: #10B981; /* Salute, crescita */
--brand-accent: #F59E0B; /* Calore, accoglienza */
```

### **3. Viola Premium**
```css
--brand-primary: #7C3AED; /* Eleganza, innovazione */
--brand-accent: #DC2626; /* Urgenza, importanza */
```

### **4. Blu Oceano**
```css
--brand-primary: #0EA5E9; /* Calma, fiducia */
--brand-accent: #F97316; /* Entusiasmo */
```

---

## 🚀 Applica i Cambiamenti

1. **Apri** `app/globals.css`
2. **Trova** la sezione `/* 🎨 BRAND COLORS */`
3. **Modifica** i valori
4. **Salva** il file
5. **Ricarica** il browser (Ctrl+R)

✅ **Fatto!** L'intero sito userà i nuovi colori automaticamente.

---

## 📋 Checklist Cambio Colori

- [ ] Modifica `--brand-primary` (colore principale)
- [ ] Modifica `--brand-primary-dark` (versione scura)
- [ ] Converti HEX → RGB e aggiorna `--brand-primary-rgb`
- [ ] Aggiorna `--brand-primary-dark-rgb`
- [ ] Modifica `--brand-accent` (CTA arancione)
- [ ] Modifica `--brand-accent-dark`
- [ ] Aggiorna `--brand-accent-rgb`
- [ ] Aggiorna `--brand-accent-dark-rgb`
- [ ] (Opzionale) Modifica `--brand-success` se necessario
- [ ] Salva e testa su Desktop + Mobile
- [ ] Commit delle modifiche

---

## 🎯 Best Practices

✅ **Contrasto**: Assicurati che i testi siano leggibili (usa [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/))  
✅ **Coerenza**: Mantieni la stessa famiglia di colori (tonalità simili)  
✅ **Accessibilità**: Ratio minimo 4.5:1 per testi normali, 3:1 per grandi  
✅ **Test**: Verifica su dispositivi reali prima del deploy

---

## 💡 Note Tecniche

- **CSS Variables** applicate tramite `var(--brand-primary)`
- **Retrocompatibilità**: Tailwind continua a funzionare con le classi esistenti
- **Performance**: Zero impatto, solo parsing CSS
- **Dark Mode**: Supportato automaticamente (usa le stesse variabili)

---

📧 Per assistenza: Modifica il file e fai un commit, il sistema Vercel deployer automaticamente!
