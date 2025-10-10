# 🎨 Cambio Rapido Colori - 60 Secondi

## ⚡ Procedura Veloce

### 1. Apri il file colori
```bash
code app/globals.css
```

### 2. Cerca questa sezione (linea ~28)
```css
/* 🎨 BRAND COLORS - Cambia questi per modificare l'intera palette */
```

### 3. Modifica i colori
```css
--brand-primary: #3257D5;        ← Cambia questo (blu principale)
--brand-accent: #EA580C;         ← Cambia questo (arancione CTA)
--brand-success: #059669;        ← Cambia questo (verde)
```

### 4. Aggiorna anche i valori RGB
Usa questo tool: https://www.rapidtables.com/convert/color/hex-to-rgb.html

```css
--brand-primary-rgb: 50, 87, 213;    ← RGB del colore principale
```

### 5. Salva e ricarica
- Salva il file (Ctrl+S)
- Ricarica il browser (Ctrl+R)

✅ **FATTO!** Tutti i colori del sito sono aggiornati.

---

## 🎨 Palette Pre-configurate

Copia e incolla direttamente nel file `globals.css`:

### **Verde Salute**
```css
--brand-primary: #10B981;
--brand-primary-dark: #059669;
--brand-primary-rgb: 16, 185, 129;
--brand-primary-dark-rgb: 5, 150, 105;
--brand-accent: #F59E0B;
--brand-accent-dark: #D97706;
--brand-accent-rgb: 245, 158, 11;
--brand-accent-dark-rgb: 217, 119, 6;
```

### **Viola Premium**
```css
--brand-primary: #7C3AED;
--brand-primary-dark: #6D28D9;
--brand-primary-rgb: 124, 58, 237;
--brand-primary-dark-rgb: 109, 40, 217;
--brand-accent: #DC2626;
--brand-accent-dark: #B91C1C;
--brand-accent-rgb: 220, 38, 38;
--brand-accent-dark-rgb: 185, 28, 28;
```

### **Blu Oceano**
```css
--brand-primary: #0EA5E9;
--brand-primary-dark: #0284C7;
--brand-primary-rgb: 14, 165, 233;
--brand-primary-dark-rgb: 2, 132, 199;
--brand-accent: #F97316;
--brand-accent-dark: #EA580C;
--brand-accent-rgb: 249, 115, 22;
--brand-accent-dark-rgb: 234, 88, 12;
```

---

## 📖 Guida Completa
Leggi `COLORS.md` per istruzioni dettagliate.

---

## 🚨 Importante
- ✅ Modifica SOLO `globals.css`
- ✅ NON modificare file `.tsx` individuali
- ✅ Testa sempre su mobile dopo il cambio
