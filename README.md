# DDW Communication — Official Website

**EVENT, BUT LOUDER.**
PT Diansyah Dinamika Wiryamanta (`DDW Communication`, `IDD COMM`, & `RMJ — Rekreasi Mata Jayakarta`).

## Tech Stack

- **Core:** React 19, Vite 8, TypeScript, Tailwind CSS v4
- **UI & Icons:** shadcn/ui, Lucide React
- **Animation & Scroll:** Motion (Framer Motion), GSAP, Lenis Smooth Scroll
- **Routing & Utilities:** React Router DOM, React Intersection Observer, Sonner

## Key Features

- **Editorial Multi-Page Architecture:** Home (`/`), Services (`/services`), Our Brands (`/brands`), Company Profile (`/company-profile`), Contact (`/contact`), and interactive 3-column Showcase Detail pages (`/showcase/:slug`).
- **Performance Optimized:** Compressed WebP/PNG visual assets (`-57%`), `IntersectionObserver`-based `LazyImage` + progressive frame loading on detail pages, and `React.lazy()` route code splitting.
- **Responsive Design:** Tailored editorial layouts for desktop and mobile with official Brief 2027 palette (`#F5F3EF` Ivory, `#E7E3DA` Plinth, `#111111` Charcoal, `#A39F98` Stone, `#B09B72` Champagne).

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
