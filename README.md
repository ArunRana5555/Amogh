# Torani India — Frontend Clone

A pixel-accurate, fully responsive React frontend inspired by [torani.in](https://www.torani.in).

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (http://localhost:3000)
npm start

# 3. Build for production
npm run build
```

---

## 📁 Folder Structure

```
torani-fashion/
├── public/
│   └── index.html              # HTML shell — loads Google Fonts (Cormorant + Jost)
│
├── src/
│   ├── index.js                # React root — mounts <App />
│   ├── App.js                  # Router setup — Navbar, Routes, Footer
│   │
│   ├── data/
│   │   └── constants.js        # ← ALL site data lives here
│   │                             (nav items, slides, products, categories,
│   │                              blog posts, footer links, trust items …)
│   │
│   ├── hooks/
│   │   ├── useScrollReveal.js  # IntersectionObserver scroll-reveal hook
│   │   └── useAutoSlider.js    # Auto-advance carousel / slider hook
│   │
│   ├── assets/
│   │   └── icons.js            # All SVG icons as React components
│   │
│   ├── styles/
│   │   └── global.css          # CSS variables, reset, animations, utility classes
│   │
│   ├── components/
│   │   ├── UI/
│   │   │   ├── OrnamentDivider.jsx / .module.css   # Gold star divider
│   │   │   └── FabricPattern.jsx                   # SVG fabric texture (no images)
│   │   │
│   │   ├── Ticker/
│   │   │   ├── Ticker.jsx          # Top scrolling marquee ticker
│   │   │   └── Ticker.module.css
│   │   │
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx          # Fixed navbar, mega-dropdowns, mobile drawer
│   │   │   └── Navbar.module.css   # Scroll-aware transparent → frosted glass
│   │   │
│   │   ├── HeroSlider/
│   │   │   ├── HeroSlider.jsx      # Auto-advance full-viewport slider
│   │   │   └── HeroSlider.module.css
│   │   │
│   │   ├── CategoryStrip/
│   │   │   ├── CategoryStrip.jsx   # Horizontal-scroll tile strip + mobile pills
│   │   │   └── CategoryStrip.module.css
│   │   │
│   │   ├── Bestsellers/
│   │   │   ├── Bestsellers.jsx     # 4-col product grid with hover effects
│   │   │   └── Bestsellers.module.css
│   │   │
│   │   ├── IconsSection/
│   │   │   ├── IconsSection.jsx    # Celebrity feature section (large + side cards)
│   │   │   └── IconsSection.module.css
│   │   │
│   │   ├── WeddingEdit/
│   │   │   ├── WeddingEdit.jsx     # 4-panel wedding edit grid
│   │   │   └── WeddingEdit.module.css
│   │   │
│   │   ├── BudgetSection/
│   │   │   ├── BudgetSection.jsx   # 3-panel "Best on Budget" section
│   │   │   └── BudgetSection.module.css
│   │   │
│   │   ├── BlogSection/
│   │   │   ├── BlogSection.jsx     # Blog post card grid
│   │   │   └── BlogSection.module.css
│   │   │
│   │   ├── TrustBar/
│   │   │   ├── TrustBar.jsx        # 5-item trust/features bar
│   │   │   └── TrustBar.module.css
│   │   │
│   │   └── Footer/
│   │       ├── Footer.jsx          # Full footer with links + newsletter
│   │       └── Footer.module.css
│   │
│   └── pages/
│       ├── HomePage.jsx            # Assembles all sections in order
│       ├── CollectionPage.jsx      # /collections/:slug — product grid
│       ├── CollectionPage.module.css
│       ├── ProductPage.jsx         # /products/:slug — single product detail
│       └── ProductPage.module.css
│
└── package.json
```

---

## ✨ Features

| Feature | Details |
|---|---|
| **Hero Slider** | Auto-advances every 5s, cross-fade, staggered text reveals, dot indicators |
| **Navbar** | Transparent over hero → frosted glass on scroll, mega-dropdowns, mobile drawer |
| **Mobile Drawer** | Slide-in, category expand/collapse, pill filters |
| **Category Strips** | Horizontal-scroll with SVG fabric patterns, hover animations |
| **Bestsellers Grid** | Hover lift + quick-view overlay + wishlist toggle |
| **Scroll Reveal** | Every section animates in via IntersectionObserver |
| **Celebrity Section** | Large/small card grid with video play button |
| **Wedding Edit** | 4-panel grid with star-pattern overlays |
| **Blog Section** | Card grid with thumbnail gradients and read-more arrow |
| **Footer** | Newsletter subscribe, link columns, social links |
| **Responsive** | Mobile-first, all breakpoints handled in each component |
| **No images needed** | SVG FabricPattern generates unique texture for every card |

---

## 🎨 Design Tokens

All colours, fonts, and spacing are controlled via CSS custom properties in `src/styles/global.css`:

```css
--cream:       #F5F0E8
--gold:        #C4A96A
--charcoal:    #1A1A1A
--warm-white:  #FDFAF5
--font-display: 'Cormorant Garamond', Georgia, serif
--font-body:   'Jost', sans-serif
```

---

## 🔧 Customisation

- **Add/change products** → edit `BESTSELLERS` in `src/data/constants.js`
- **Add slides** → edit `HERO_SLIDES` in `src/data/constants.js`
- **Add categories** → edit `WOMEN_CATEGORIES` / `MEN_CATEGORIES`
- **Change colours** → edit CSS variables in `src/styles/global.css`
- **Add real images** → replace `<FabricPattern />` in cards with `<img />` tags
