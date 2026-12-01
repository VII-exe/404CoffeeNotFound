# 404COFFEENOTFOUND

> **Coffee not found. Please brew again.**

A landing page for a fictional specialty café, designed as a retro **404 error page** that turns out to be a coffee shop. Built as a frontend portfolio piece: a real brand voice, a working cart, and careful engineering underneath (accessibility, SEO, performance, typed code).

|                        Desktop                        |                       Mobile                        |
| :---------------------------------------------------: | :-------------------------------------------------: |
| ![Hero on desktop](docs/screenshots/hero-desktop.png) | ![Hero on mobile](docs/screenshots/hero-mobile.png) |

> The café, its address, hours, phone and email are **fictional demonstration content**. No real business, place or person is represented.

## The idea

The first screen reads as an error: a big `404`, a status line (`SYSTEM STATUS: COFFEE NOT FOUND`), a blinking cursor. Then you notice the zero is a red coffee mug.

- **Neutral interface, colourful cups.** White, grays, beige and soft black carry the page. Colour lives only in the cups and drinks.
- **Retro in the details, contemporary in the layout.** Bevelled square buttons, title-bar windows for things that are "documents" (menu items, terminal, order drawer), pixel type for short titles, plenty of space.
- **Original pixel art.** Every illustration is generated from code as a small crisp SVG (`npm run art`). No stock photography, so no licences and a tiny payload.

## Features

- **Two languages**: Brazilian Portuguese (primary) and English, with a header switcher, a shareable `?lang=en` URL, a saved choice, and localised `<html lang>`, title, share tags and `hreflang` links
- Single page with real anchor navigation, smooth scrolling and a current-section indicator
- Responsive header with an accessible mobile menu (native `<dialog>`)
- Coffee menu with four products, hover and press feedback, and "Added" confirmation
- **Cart**: add, change quantity, remove, running total in BRL, order drawer, simulated order
- Cart **persisted in `localStorage`** (validated on read, synced across tabs, safe when storage is blocked)
- Screen-reader announcements for every cart change (polite live region)
- Back-to-top button, terminal "typing" moment, one-time scroll entrances
- `prefers-reduced-motion` respected everywhere; decorative loops stop after about five seconds
- SEO: title, description, canonical, Open Graph, Twitter Card, JSON-LD, sitemap, robots, social image, favicons

## Tech stack

| Area      | Choice                                                                      |
| --------- | --------------------------------------------------------------------------- |
| Build     | [Vite](https://vite.dev) 8                                                  |
| UI        | React 19 + TypeScript 6                                                     |
| Styling   | Tailwind CSS 4 (tokens in `@theme`) plus a small amount of custom CSS       |
| Icons     | [Lucide React](https://lucide.dev)                                          |
| Fonts     | Pixelify Sans, Outfit and Silkscreen via Google Fonts                       |
| Quality   | ESLint 10 (typescript-eslint, react-hooks), Prettier, `tsc`                 |
| Animation | Plain CSS (transitions, keyframes, `@starting-style`). No animation library |

No backend, database, auth or router. shadcn/ui was deliberately not added: native elements (`<dialog>`, `<a>`, `<button>`) already cover every component here.

## Getting started

Requires Node.js 20.19+ (22 recommended).

```bash
npm install
npm run dev
```

Open the URL Vite prints (http://localhost:5173).

### Scripts

| Script                 | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| `npm run dev`          | Start the dev server                                                        |
| `npm run build`        | Type-check and create the production build in `dist/`                       |
| `npm run preview`      | Serve the production build locally                                          |
| `npm run typecheck`    | TypeScript project check                                                    |
| `npm run lint`         | ESLint                                                                      |
| `npm run format`       | Prettier (write)                                                            |
| `npm run format:check` | Prettier (check only)                                                       |
| `npm run validate`     | Type-check, lint, format check and build in one go                          |
| `npm run art`          | Regenerate every pixel-art SVG in `src/assets/images/` and the favicon      |
| `npm run social`       | Regenerate `og-image.png` and `apple-touch-icon.png` (needs Chrome or Edge) |

## Configuration

Copy nothing: `.env` already holds safe placeholders. Override them in `.env.local` (git-ignored) or in your host's environment variables.

| Variable            | Purpose                                                                                                                                                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_SITE_URL`     | **Replace before publishing.** Public URL without trailing slash. Feeds canonical, `hreflang`, Open Graph, JSON-LD, `sitemap.xml` and `robots.txt`. Defaults to the placeholder `https://404coffeenotfound.example` |
| `VITE_BASE`         | Sub-path when not served from the domain root, e.g. `/my-repo/` for GitHub Pages                                                                                                                                    |
| `VITE_MAP_URL`      | Optional. Where "Open map" goes. Empty keeps the demo dialog                                                                                                                                                        |
| `VITE_WHATSAPP_URL` | Optional. Where "Chat on WhatsApp" goes, e.g. `https://wa.me/<number>`. Empty keeps the demo dialog                                                                                                                 |

The two button URLs are empty on purpose: the café is fictional, so the buttons open an explanatory "Map not found" dialog instead of pointing at a real address or number.

## Languages

Brazilian Portuguese (`pt-BR`) is the primary language and English (`en`) the secondary one. All visible text, alt text, ARIA labels, number formats and the document metadata live in one typed file, [`src/i18n/messages.ts`](src/i18n/messages.ts); there is no i18n library.

- **Which language loads:** `?lang=en` (or `?lang=pt`) in the URL, then the choice saved in `localStorage`, then Brazilian Portuguese. The URL always mirrors the active language, so a link can be shared as is.
- **Switching:** the PT / EN buttons in the header (inside the menu on phones). The page text, `<html lang>`, title, description and Open Graph tags update without a reload.
- **Search engines:** `index.html` is the Portuguese version, with `hreflang` links to the English URL (also listed in `sitemap.xml`). Because the page is rendered in the browser, crawlers that do not run scripts only see the Portuguese metadata.
- **Prices** are always in Brazilian reais; only the number format follows the language (`R$ 14,00` and `R$14.00`).
- **Adding a language:** add it to `Lang` and `messages` in `messages.ts` (TypeScript flags every missing key), then to `parseLang` and the switcher.

## Deploying

The build is a static folder (`dist/`). Nothing is published automatically.

**Vercel or Netlify**: import the repository, keep the defaults (`npm run build`, output `dist`), and set `VITE_SITE_URL` to the final domain. `netlify.toml` is included.

**GitHub Pages**: set `VITE_SITE_URL` (`https://<user>.github.io`) and `VITE_BASE` (`/<repository-name>/`), then run the manual workflow in `.github/workflows/deploy-pages.yml`. Locally:

```bash
VITE_SITE_URL=https://<user>.github.io VITE_BASE=/<repository-name>/ npm run build
```

**Before going live**, also replace the demonstration details in `src/data/site.ts` (address, email, phone) and add `address`, `telephone` and `openingHours` to the JSON-LD in `index.html` once they are real.

## Project structure

```text
src/
├── assets/images/        Pixel-art SVGs (generated, do not edit by hand)
├── components/
│   ├── layout/           Header, MobileMenu, Footer, Logo
│   ├── sections/         Hero, MenuSection, AboutSection, DeveloperSection,
│   │                     GallerySection, LocationSection
│   └── ui/               RetroButton, CoffeeCard, CartDrawer, CartAnnouncer,
│                         NoticeDialog, BackToTop, Reveal
├── context/              CartProvider (+ context object)
├── i18n/                 messages.ts (pt-BR + en), provider, language helpers
├── data/                 products.ts, site.ts (static content)
├── hooks/                useCart, useModalDialog, useInView, useFlash,
│                         useScrolledPast, useActiveSection, useI18n
├── lib/                  cart reducer, storage, formatting, css helper
├── types/                Shared types
├── App.tsx · main.tsx · index.css
scripts/
├── generate-art.mjs      Pixel-art generator (canvas, cups, scenes, favicon)
├── generate-social.mjs   Open Graph image + Apple touch icon via headless Chrome
├── art/ · social/        Generator internals and HTML templates
public/                   favicon, og-image.png, apple-touch-icon.png
```

## Engineering notes

**State.** The cart is a pure reducer (`src/lib/cart.ts`) behind a small context. Data read from `localStorage` is treated as untrusted: unknown products, duplicates and bad quantities are dropped. Prices are integers in centavos.

**Modals.** The order drawer, mobile menu and demo notices use the native `<dialog>` element, so focus trapping, the inert background, Escape to close and focus restoration come from the browser. The page does not scroll while one is open (`html:has(dialog[open])`).

**Accessibility (WCAG 2.2 AA target).** Skip link, landmarks, one `h1`, ordered headings, visible 3px focus ring (white on dark sections), 44px touch targets, `aria-current` on the active section, `aria-expanded` on the menu button, live region for cart updates, meaningful `alt` text (decorative chrome is `aria-hidden`), body text at 7:1 contrast or better.

**Motion.** Motion follows a short list of rules: transform and opacity only, strong ease-out curves, press feedback under 160 ms, exits faster than entrances, hover effects only on devices that hover. Every animation sits inside `prefers-reduced-motion: no-preference`, so with reduced motion the final state simply renders. Looping decoration (cursor, LED, steam) ends after about five seconds.

**Performance.** About 80 kB of JavaScript (gzip), 7 kB of CSS, every illustration between 2 and 15 kB. The hero image is a real file with `fetchpriority="high"` and intrinsic dimensions; everything below the fold is `loading="lazy"`. Images reserve their space, so they cause no layout shift.

**Responsive hero.** The hero scales with the viewport _height_ so the whole first screen (status bar, `404`, title, actions) fits from phones to 1366×768 laptops, and its layout switches on the width of the hero itself (container queries), not on the screen.

## Adding screenshots

`docs/screenshots/` holds the two images used above. To refresh them, run the dev server and capture 1440×900 and 390×844 views of http://localhost:5173, then overwrite `hero-desktop.png` and `hero-mobile.png`.

## Replacing the art with photographs

All images live in `src/assets/images/` and are referenced from `src/data/products.ts` and the section components with explicit `width` and `height`; their `alt` texts live in `src/i18n/messages.ts`, one per language. To use photographs, drop optimised WebP or AVIF files next to them (descriptive names, for example `404coffeenotfound-cappuccino.webp`), update the imports and keep the `alt` text.

## Credits

Illustrations, copy and code are original to this project. Fonts: Pixelify Sans, Outfit and Silkscreen (SIL Open Font License) from Google Fonts. Icons: Lucide (ISC).
