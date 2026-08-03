# Robuzta Techlabs Website

A modern, high-performance web application for **Robuzta Techlabs** — a multi-brand device repair company based in Ahmedabad, Gujarat, India.

---

## Tech Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | React 18 | Component-driven UI architecture |
| Build Tool | Vite | HMR, ES module bundling, instant dev server |
| Routing | React Router v6 | Declarative client routing with clean route aliases |
| Styles | CSS3 (Vanilla) | PCB Workshop design system & HSL tokens |
| 3D | Three.js | Hero interactive PCB trace network WebGL canvas |
| Animations | AOS | Scroll reveals & reduced-motion support |
| Carousel | Swiper | Testimonial sliders & hero carousel |
| Icons | Font Awesome 6 | Bundled via npm |
| Fonts | Google Fonts | Space Grotesk, Inter, JetBrains Mono |

---

## How to Run

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
# Open: http://localhost:3000
```

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## Project Structure

```
robuzta-website/
├── index.html              ← Root HTML template
├── package.json            ← Dependencies & NPM scripts
├── vite.config.js          ← Vite build configuration
├── public/
│   └── assets/             ← Public static images, icons & fonts
└── src/
    ├── main.jsx            ← Application entry point
    ├── App.jsx             ← Main App layout & route setup
    ├── styles/
    │   └── style.css       ← PCB Workshop design system CSS
    ├── components/
    │   ├── Header.jsx      ← Sticky header + liquid active nav indicator
    │   ├── Footer.jsx      ← Shared footer component
    │   ├── Hero3D.jsx      ← Interactive Three.js WebGL canvas
    │   ├── StatsCounter.jsx← Animated intersection observer counters
    │   ├── FAQAccordion.jsx← Interactive accessible FAQ accordion
    │   ├── TestimonialsSwiper.jsx ← Swiper carousel with custom controls
    │   ├── QuoteForm.jsx   ← Formspree validated estimate form
    │   └── SEO.jsx         ← Head title, meta tags & JSON-LD schema
    └── pages/
        ├── Home.jsx        ← Homepage route
        ├── Services.jsx    ← Services list route
        ├── About.jsx        grand company info route
        ├── Contact.jsx     ← Contact page & map route
        ├── Blog.jsx        ← Tech blog listing
        ├── BlogPost1.jsx   ← "5 Signs Your Battery Needs Replacing"
        ├── BlogPost2.jsx   ← "Screen Crack vs. LCD Damage"
        ├── NotFound.jsx    ← 404 error page
        └── PortfolioDemo.jsx ← Liquid nav showcase route
```

---

## Form Setup (Formspree)

The contact and quote forms support Formspree endpoints. Pass your Formspree ID to `<QuoteForm endpoint="https://formspree.io/f/YOUR_FORM_ID" />`.
Until configured, forms fall back to interactive client validation with simulated success state feedback.

---

## Design System

**Palette — PCB Workshop**
- `Midnight Steel` `hsl(220, 24%, 9%)` — background
- `Precision Blue` `hsl(213, 88%, 52%)` — primary accent
- `Circuit Copper` `hsl(22, 90%, 52%)` — secondary accent / CTA
- `System Green` `hsl(155, 75%, 46%)` — status / trust signals
