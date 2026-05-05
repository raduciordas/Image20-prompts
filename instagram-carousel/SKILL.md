---
name: instagram-carousel
description: Creează postări de tip carusel pentru Instagram în format 4:5 (1080x1350px). Folosește acest skill ori de câte ori utilizatorul cere slide-uri Instagram, carusel social media, postare cu mai multe slide-uri, conținut Instagram cu format vertical, prezentare vizuală pentru Instagram sau orice tip de carusel pentru rețele sociale. Generează un artifact HTML interactiv cu toate slide-urile, paletă de culori editabilă, tipografie, și export vizual. Declanșează chiar dacă utilizatorul spune doar "fă-mi un carusel" sau "slide-uri pentru Instagram".
---

# Skill: Instagram Carousel Creator (Format 4:5)

Generează un **artifact HTML interactiv** care simulează slide-uri de Instagram format 4:5 (1080×1350px), cu paletă de culori complet editabilă, preview live și navigare între slide-uri.

---

## 1. COLECTARE INFORMAȚII

Întreabă utilizatorul (sau extrage din context):

| Câmp | Întrebare |
|------|-----------|
| **Subiect** | Despre ce este caruselul? |
| **Nr. slide-uri** | Câte slide-uri? (recomandat 5–10) |
| **Stil vizual** | Minimalist, bold, elegant, playful, dark, pastel? |
| **Culori** | Culori preferate sau lasă Claude să aleagă? |
| **Font** | Preferință font sau Claude alege? |
| **Logo/Brand** | Există text de brand sau handle Instagram? |
| **CTA final** | Ce spune ultimul slide? (ex: "Urmărește-ne!") |

Dacă utilizatorul nu specifică, **alege tu** stilul potrivit subiectului.

---

## 2. STRUCTURA UNUI CARUSEL BUN

### Slide 1 — HOOK (Cârlig)
- Titlu mare, bold, intrigant
- Întrebare sau afirmație surprinzătoare
- Vizual dominant
- **Scop:** Oprește scroll-ul

### Slide 2–(N-1) — CONȚINUT
- Un singur concept per slide
- Titlu scurt + body text concis (max 3–4 rânduri)
- Număr slide vizibil (ex: 02/07)
- Element grafic consistent (linie, formă, icon)

### Slide Final — CTA (Call to Action)
- "Salvează postarea!"
- "Urmărește pentru mai mult!"
- "Trimite unui prieten!"
- "Comenteaza AI si iti trimit un ghid complet."
- Handle Instagram (@yoocode.ro)

---

## 3. DESIGN SYSTEM

### Format
- **Dimensiune:** 1080 × 1350px (4:5 ratio)
- **Zone sigure:** 80px padding pe toate marginile
- **DPI:** 72 (web preview), 300 recomandat pentru export

### Tipografie
```
Display/Titlu:   76px, font-weight: 700–900
Subtitlu:        40px, font-weight: 500–600
Body text:       26px, font-weight: 400
Caption/Tag:     20px, font-weight: 300–400
```

### Spațiere
- Padding interior: minim 80px
- Gap între elemente: 24–40px
- Număr slide: colț dreapta-sus sau stânga-jos

---

## 4. GENERARE ARTIFACT HTML

Creează un **singur fișier HTML** cu:

### A. Paletă de culori editabilă (sidebar stânga)
```html
<!-- Color pickers pentru: -->
- bg_primary      (fundal principal)
- bg_secondary    (fundal accent/gradient)
- text_primary    (text titlu)
- text_secondary  (text body)
- accent          (linie decorativă, highlight)
- card_bg         (fundal card/casetă)
```

### B. Preview slide-uri (centru)
- Raport exact 4:5 menținut prin CSS
- Navigare prev/next cu butoane și taste săgeți
- Indicator slide activ (dots sau număr)
- Animație tranziție între slide-uri

### C. Panel setări (opțional, sidebar dreapta)
- Selector font (Google Fonts)
- Toggle dark/light mode
- Zoom in/out preview

### D. Butoane acțiuni
- "Descarcă slide" (screenshot via html2canvas)
- "Descarcă toate" (ZIP sau serie)
- "Copiază CSS" (paleta curentă)

---

## 5. TEMPLATE HTML COMPLET

Vezi `/references/html-template.md` pentru structura completă a artifact-ului.

---

## 6. PALATE DE CULORI PREDEFINITE

### Ocean Luxury
```css
--bg-primary: #000000ff;
--bg-secondary: #2f3030ff;
--text-primary: #ffffffff;
--text-secondary: #ffffffff;
--accent: #a758f6;
--card-bg: #a758f6;
```

### Forest Organic
```css
--bg-primary: #f8f8f8ff;
--bg-secondary: #969696ff;
--text-primary: #000000ff;
--text-secondary: #000000ff;
--accent: #5b1ad3ff;
--card-bg: #5b1ad3ff;
```

### Bold Electric
```css
--bg-primary: #a758f6;
--bg-secondary: #5b1ad3ff;
--text-primary: #000000;
--text-secondary: #020202ff;
--accent: #030303ff;
--card-bg: #ffffffff;
```

---

## 7. ELEMENTE GRAFICE RECOMANDATE

Folosește SVG inline pentru:
- **Linii decorative:** `<line>`, `<path>`
- **Forme geometrice:** cercuri, dreptunghiuri, triunghiuri
- **Numere slide stilizate:** mari, în fundal, semi-transparente
- **Separatoare:** gradient orizontal sau vertical
- **Icon-uri:** simple, monocromatice

---

## 8. CHECKLIST ÎNAINTE DE LIVRARE

- [ ] Toate slide-urile au conținut complet
- [ ] Color picker-ele funcționează live (fără reload)
- [ ] Raportul 4:5 este menținut la orice zoom
- [ ] Slide 1 este suficient de impactant vizual
- [ ] Ultimul slide are CTA clar
- [ ] Fonturile se încarcă din Google Fonts
- [ ] Navigarea funcționează cu taste săgeți
- [ ] Animațiile sunt fluide (CSS transitions)
- [ ] Paleta curentă se poate copia/exporta

---

## 9. REFERINȚE

- `/references/html-template.md` — Structura HTML completă cu cod
- `/references/copy-formulas.md` — Formule de copywriting pentru slide-uri
