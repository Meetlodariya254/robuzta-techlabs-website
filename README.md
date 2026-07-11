# Robuzta Techlabs Website

A complete, production-ready static website redesign for **Robuzta Techlabs** — a multi-brand device repair company based in Ahmedabad, Gujarat, India. Built as a contest submission showcasing modern UI/UX, SEO, accessibility, and performance best practices.

---

## Tech Stack

| Layer | Choice | Notes |
|---|---|---|
| Markup | HTML5 | Hand-authored, semantic |
| Styles | CSS3 (Vanilla) | Custom design system, no frameworks |
| Scripts | Vanilla JavaScript | No bundler, no transpiler |
| 3D | Three.js (CDN) | Hero PCB trace network only |
| Animations | AOS (CDN) | Scroll reveals, restrained |
| Carousel | Swiper.js (CDN) | Testimonials only |
| Icons | Font Awesome 6 (CDN) | |
| Fonts | Google Fonts (CDN) | Space Grotesk, Inter, JetBrains Mono |

**No build step. No npm. No framework.** Drop the folder on any static host and it works.

---

## Folder Structure

```
robuzta-website/
├── index.html              ← Homepage
├── services.html           ← Service detail page
├── about.html              ← Company about page
├── contact.html            ← Contact + form page
├── blog.html               ← Blog listing
├── blog-post-1.html        ← "5 Signs Your Battery Needs Replacing"
├── blog-post-2.html        ← "Screen Crack vs. LCD Damage"
├── 404.html                ← Custom 404 page
├── sitemap.xml             ← XML sitemap
├── robots.txt              ← Crawl directives
├── README.md               ← This file
└── assets/
    ├── css/
    │   └── style.css       ← All styles (design tokens → components → pages)
    ├── js/
    │   ├── components.js   ← Header/footer fetch loader + nav logic
    │   ├── hero3d.js       ← Three.js PCB canvas (index.html only)
    │   └── main.js         ← Counters, FAQ, Swiper, forms, smooth scroll
    ├── images/
    │   ├── favicon.svg     ← SVG favicon
    │   ├── hero-bg.png     ← Hero fallback image
    │   ├── service-*.png   ← Service illustrations
    │   ├── blog-thumb-*.png← Blog thumbnails
    │   └── og-image.jpg    ← Open Graph share image
    ├── components/
    │   ├── header.html     ← Shared header partial
    │   └── footer.html     ← Shared footer partial
    └── fonts/              ← (empty — fonts loaded from Google CDN)
```

---

## How to Run

### Option 1 — Open directly (recommended for local testing)
```
Open index.html in Chrome, Firefox, Safari, or Edge
```
> ⚠️ The header/footer include loader uses `fetch()`. In Chrome, you may need to serve from a local server due to CORS restrictions on `file://` URLs. Use VS Code Live Server or any simple HTTP server.

### Option 2 — Local HTTP server (Python)
```bash
# Python 3
python -m http.server 8080
# Then open: http://localhost:8080
```

### Option 3 — VS Code Live Server
Install the "Live Server" extension, right-click `index.html` → "Open with Live Server".

---

## Form Setup (Required)

The contact and quote forms are wired to [Formspree](https://formspree.io):

1. Create a free Formspree account at [formspree.io](https://formspree.io)
2. Create a new form — copy the endpoint ID (looks like `xabcdefg`)
3. In both `index.html` and `contact.html`, find:
   ```html
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```
4. Replace `YOUR_FORM_ID` with your actual endpoint ID

Until this is configured, the forms still work with full client-side validation — submissions show a simulated success message.

---

## Design System

**Palette — PCB Workshop**
- `Midnight Steel` `hsl(220, 24%, 9%)` — background
- `Precision Blue` `hsl(213, 88%, 52%)` — primary accent
- `Circuit Copper` `hsl(22, 90%, 52%)` — secondary accent / CTA
- `System Green` `hsl(155, 75%, 46%)` — status / trust signals

**Typography**
- Display: Space Grotesk (Google Fonts)
- Body: Inter (Google Fonts)
- Data/Labels: JetBrains Mono (Google Fonts)

**Signature Element**
The hero section features a Three.js PCB trace network — animated circuit-board nodes and traces that react to cursor movement. Degrades gracefully to a CSS gradient on reduced-motion / mobile. This is the only place Three.js appears.

---

## SEO Implementation
- Unique `<title>` + meta description on every page
- Canonical tags
- Open Graph + Twitter Card tags
- JSON-LD structured data: `LocalBusiness`, `FAQPage`, `Service`, `BlogPosting`, `BreadcrumbList`
- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`, `<article>`, `<section>`)
- One `<h1>` per page, logical heading hierarchy
- `sitemap.xml` and `robots.txt`

## Accessibility
- Skip-to-content link on every page
- WCAG AA color contrast (dark-on-dark palette verified)
- `aria-label` on all icon-only buttons and nav toggle
- `aria-expanded` on FAQ accordion items
- Keyboard-navigable mobile menu (Escape to close)
- `prefers-reduced-motion` disables all animations + Three.js
- Descriptive `alt` text on content images; decorative images use `alt=""`

## Performance
- `font-display: swap` via Google Fonts `display=swap`
- `loading="lazy"` on all below-fold images
- Explicit `width`/`height` on images (prevents CLS)
- Three.js and Swiper only loaded on pages that use them
- Non-critical scripts all use `defer`
- IntersectionObserver pauses Three.js animation when hero is off-screen

---

## Browser Compatibility
Tested in: Chrome 124+, Firefox 125+, Safari 17+, Edge 124+.
Zero console errors on all browsers with a clean profile.

---

## Credits
- Business: [Robuzta Techlabs](https://robuzta.com)
- Built by: Custom rebuild for contest submission (Sanuma India Pvt. Ltd. Web Development Contest)
- Icons: Font Awesome 6 (free tier)
- Fonts: Google Fonts
- Animation: Three.js r134, AOS 2.3.4, Swiper 11
