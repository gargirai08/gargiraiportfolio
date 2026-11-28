# Gargi Rai — Personal Portfolio & Digital Journal 🌸

> *"Still becoming. Always creating."*

A bespoke personal portfolio website designed for **Gargi Rai**, first-year Computer Science student specialising in AI & ML at Newton School of Technology.

Crafted with a **Pinterest-inspired digital scrapbook** aesthetic blended seamlessly with **minimalist editorial web design** and a modern tech portfolio.

---

## ✨ Features & Visual Identity

- **Warm Editorial Color Palette**: Warm ivory (`#FAF8F5`), soft champagne (`#EFE7DA`), dusty rose & blush accents (`#CF7B83`), muted sage green (`#9AA887`), soft lavender (`#C3B6DB`), and deep espresso typography (`#2A2523`).
- **Scrapbook Detailing**: Handcrafted washi tapes with authentic torn edges, polaroid photo frames with subtle natural tilt, postal stamps, and pinned sticky notes.
- **Editorial Typography**: Combined Google Fonts: *Playfair Display* & *Cormorant Garamond* (editorial serif), *Plus Jakarta Sans* (clean sans-serif), and *Caveat* & *Reenie Beanie* (warm handwritten annotations).
- **Interactive Experiences**:
  - **Hero Landing Page**: Editorial polaroid with washi tape, floating star doodles, scroll cue, and introduction pill.
  - **About Me**: Journal page texture with lined notebook paper, personality tags (`CREATIVE · AMBITIOUS · CURIOUS · AUTHENTIC · EMPATHETIC`), and "Currently Exploring" note.
  - **My Little World (Hobbies)**: 7 distinct creative outlets (Dance, Reading with genre pills, Music with interactive soundtrack player, Travelling with postcards, Writing with vintage notebook texture, Design with aesthetic swatches, and Coding with logic preview).
  - **Academic Journey**: Newton School of Technology card, first-year AI & ML specialization, and interactive 4-milestone timeline with "+ Add Milestone" functionality.
  - **Skills & Tech**: Python, CLI, and Terminal cards + "Things I want to explore next" (AI, ML, Web Dev, Creative Coding, Polyglot curiosity) + an interactive Python mini-terminal runner!
  - **Projects / Experiments**: Honest, inspiring beginner space celebrating the learning process ("Every expert was once a beginner") + an interactive idea wall with sticky notes.
  - **Inspiration (Currently)**: Live-editable scrapbook cards for currently reading, listening to, exploring, dreaming about, and learning.
  - **Photo Gallery**: Pinterest moodboard with polaroid frames, category filter tabs, and full lightbox modal.
  - **Connect With Me**: Clean social cards with marked placeholders, copy-to-clipboard email with toast notice, and "Say hello!" button with celebratory confetti.
  - **Audio Chime Toggle**: Calming ambient chord chime synthesized on the fly via the Web Audio API without bulky audio files.
  - **Desktop Custom Cursor**: Subtle soft blush trailing ring that respects `prefers-reduced-motion`.

---

## 🚀 How to Run Locally

### Option 1: One-Click Script
```bash
./run.sh
```

### Option 2: Using Vite & Node (Development Mode)
```bash
export PATH="/Users/gargi.rai/.gemini/antigravity/tools/node-v20.18.0-darwin-arm64/bin:$PATH"
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Option 3: Using Built-in Python 3 (Zero Node Installation Required)
```bash
python3 -m http.server 3000 --directory dist
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Option 4: Open Directly in Browser
You can open `dist/index.html` directly in Safari or Chrome!

---

## 🎨 How to Customize Content

All personal information, social links, reading list, and photos are centralized in a single, cleanly documented file:

📂 [`src/data/portfolioData.ts`](file:///Users/gargi.rai/.gemini/antigravity/scratch/gargi-portfolio/src/data/portfolioData.ts)

- **Update Social Links**: Open `portfolioData.ts` and replace the placeholder URLs in `connect.socials`.
- **Add or Change Photos**: Add your own image URLs or drop local images into `public/` and update `portfolioData.gallery`.
- **Update Hobbies & Books**: Modify `portfolioData.hobbies` or `portfolioData.inspiration`.
- **Rebuild**: Run `npm run build` to update the production `dist/` bundle in milliseconds.

---

## 📁 Project Structure

```
gargi-portfolio/
├── dist/                      # Production-ready static build
│   ├── index.html
│   └── assets/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx         # Editorial navigation bar & mobile drawer
│   │   ├── Hero.tsx           # Opening hero screen & polaroid
│   │   ├── About.tsx          # Journal entry, personality tags, exploring card
│   │   ├── Hobbies.tsx        # 7 creative outlets & mini music player
│   │   ├── AcademicJourney.tsx# NST profile & interactive timeline
│   │   ├── SkillsTech.tsx     # Python, CLI, Terminal & mini terminal widget
│   │   ├── ProjectsPlaceholder.tsx # Beginner celebration & interactive idea wall
│   │   ├── InspirationCurrently.tsx # Editable snapshot cards
│   │   ├── PhotoGallery.tsx   # Pinterest moodboard & lightbox modal
│   │   ├── Connect.tsx        # Social cards, email copy & confetti button
│   │   ├── Footer.tsx         # Minimalist quote & back-to-top button
│   │   ├── WashiTape.tsx      # Authentic pastel washi tape generator
│   │   └── CustomCursor.tsx   # Subtle trailing blush cursor
│   ├── data/
│   │   └── portfolioData.ts   # Centralized data file for easy editing
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css              # Custom paper textures & scrapbook styling
├── public/                    # Static assets & favicons
├── package.json
├── tailwind.config.js         # Editorial color palette & typography setup
├── vite.config.ts
├── run.sh                     # Convenient startup script
└── README.md
```

---

Made with curiosity, creativity & a little bit of coffee ♡  
**Gargi Rai © 2026**

