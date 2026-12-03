# 404COFFEENOTFOUND

> **Coffee not found. Please brew again.**

A landing page for a fictional specialty café, designed as a retro **404 error page** that turns out to be a coffee shop. Built as a frontend portfolio piece: a real brand, a working cart, two languages, and careful engineering underneath (accessibility, SEO, performance, typed code).

|                        Desktop                        |                       Mobile                        |
| :---------------------------------------------------: | :-------------------------------------------------: |
| ![Hero on desktop](docs/screenshots/hero-desktop.png) | ![Hero on mobile](docs/screenshots/hero-mobile.png) |

> The café, its address, hours, phone and email are **fictional demonstration content**. No real business, place or person is represented.

## The idea

The first screen is an error: a huge stacked **404 COFFEE NOT FOUND** in hard-shadowed pixel type, three window controls in the corner, and the brand logo, a file icon holding a coffee mug. Then the page turns out to be a café.

- **The logo sets the palette.** Black, white and a lavender haze (`#D1D2DE`). The interface is monochrome; colour only appears in the real photographs.
- **Retro OS, contemporary layout.** Hard offset shadows, buttons that press into their own shadow, title-bar windows, a terminal, pixel type, lots of space.
- **Type:** Press Start 2P (primary) and Silkscreen (secondary), both from Google Fonts.
- **Original pixel art.** The illustrations and the animated sprite sheets are generated from code as tiny crisp SVGs (`npm run art`), mapped to the logo palette.

## Features

- **Hero from the mockup**, with a typewriter entrance and shadows that follow the pointer like a light source
- **Working window controls**: minimize jumps to the menu, maximize toggles full screen, close opens a 404 notice
- **Flip cards**: hover a coffee card and it flips to a real photograph of the drink. The camera button in the title bar does the same for keyboard and touch users
- **8-bit pixel-art animations**, all frame-by-frame sprite sheets:
  - a coffee-mug **mascot** that runs across a pixel strip above the menu and finds a steaming espresso ("Café encontrado!")
  - **steam** that rises from the cups (and **frost** that twinkles on the cold brew) while you hover or focus a card
  - a **coffee bean** that spins through an 8px-snapped arc into the cart when you add a drink
  - **pixel sparks** on every button press, and a **pixel trail** that follows the pointer in the hero
  - an empty-order mascot that blinks, and a hopping mascot with **fireworks** on the order receipt
- **Smooth scrolling** ([Lenis](https://lenis.darkroom.engineering)) with smooth, accurate anchor jumps, plus a pixel scroll-progress bar
- **Two languages**: Brazilian Portuguese (primary) and English (secondary), with a header switcher, a shareable `?lang=en` URL, a saved choice, and localised `<html lang>`, title, share tags and `hreflang` links
- **Cart**: add, change quantity, remove, total in BRL, order drawer, simulated order, persisted in `localStorage` (validated on read, synced across tabs, safe when storage is blocked), announced to screen readers
- Responsive header with an accessible mobile menu (native `<dialog>`), current-section indicator, back-to-top
- A terminal that "types" once when it scrolls into view
- `prefers-reduced-motion` respected everywhere: no smooth scrolling, no flip animation, no typing, no sprites, sparks, bean or trail, nothing left hidden (the mascot simply stands next to the cup)
- SEO: title, description, canonical, `hreflang`, Open Graph, Twitter Card, JSON-LD, sitemap, robots, social image, favicons

## Tech stack

| Area      | Choice                                                                                                      |
| --------- | ----------------------------------------------------------------------------------------------------------- |
| Build     | [Vite](https://vite.dev) 8                                                                                  |
| UI        | React 19 + TypeScript 6                                                                                     |
| Styling   | Tailwind CSS 4 (tokens in `@theme`) plus custom CSS for the retro details                                   |
| Scrolling | Lenis                                                                                                       |
| Icons     | [Lucide React](https://lucide.dev)                                                                          |
| Fonts     | Press Start 2P and Silkscreen via Google Fonts                                                              |
| Quality   | ESLint 10 (typescript-eslint, react-hooks), Prettier, `tsc`                                                 |
| Animation | CSS (transitions, keyframes, `@property`, scroll-driven animation, `@starting-style`). No animation library |

No backend, database, auth or router. shadcn/ui was deliberately not added: native elements (`<dialog>`, `<a>`, `<button>`) cover every component here.

## Getting started

Requires Node.js 20.19+ (22 recommended).

```bash
npm install
npm run dev
```

Open the URL Vite prints (http://localhost:5173).

### Scripts

| Script                 | What it does                                                                                   |
| ---------------------- | ---------------------------------------------------------------------------------------------- |
| `npm run dev`          | Start the dev server                                                                           |
| `npm run build`        | Type-check and create the production build in `dist/`                                          |
| `npm run preview`      | Serve the production build locally                                                             |
| `npm run typecheck`    | TypeScript project check                                                                       |
| `npm run lint`         | ESLint                                                                                         |
| `npm run format`       | Prettier (write)                                                                               |
| `npm run format:check` | Prettier (check only)                                                                          |
| `npm run validate`     | Type-check, lint, format check and build in one go                                             |
| `npm run art`          | Regenerate the pixel-art SVGs (`src/assets/images/`) and sprite sheets (`src/assets/sprites/`) |
| `npm run social`       | Regenerate `og-image.png` and `apple-touch-icon.png` (needs Chrome or Edge)                    |

## Configuration

`.env` already holds safe placeholders. Override them in `.env.local` (git-ignored) or in your host's environment variables.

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
- **Switching:** the PT / EN buttons in the header (inside the menu on phones). Text, `<html lang>`, title, description and Open Graph tags update without a reload.
- **Search engines:** `index.html` is the Portuguese version, with `hreflang` links to the English URL (also in `sitemap.xml`). The page is rendered in the browser, so crawlers that do not run scripts only see the Portuguese metadata.
- **Prices** are always in Brazilian reais; only the number format follows the language (`R$ 14,00` and `R$14.00`).
- **Adding a language:** add it to `Lang` and `messages` in `messages.ts` (TypeScript flags every missing key), then to `parseLang` and the switcher.

## Photographs and credits

The photographs on the back of the coffee cards are free-licence stand-ins from Wikimedia Commons, credited in the page footer:

| Drink      | Photo                                                                                                                     | Licence      |
| ---------- | ------------------------------------------------------------------------------------------------------------------------- | ------------ |
| Espresso   | [Espresso Coffee 01](https://commons.wikimedia.org/wiki/File:Espresso_Coffee_01.jpg), Jubair1985                          | CC0          |
| Cappuccino | [Latte art on cappuccino](<https://commons.wikimedia.org/wiki/File:Latte_art_on_cappuccino_(Unsplash).jpg>), Drew Coffman | CC0          |
| Latte      | [Latte art 4](https://commons.wikimedia.org/wiki/File:Latte_art_4.jpg), Kim Sanso                                         | CC0          |
| Cold Brew  | [Japanese iced coffee 01](https://commons.wikimedia.org/wiki/File:Japanese_iced_coffee_-_01.jpg), Quercus acuta           | CC BY-SA 4.0 |

To use the café's own photographs, replace the four files in `src/assets/photos/` (keep the names, or update the imports in `src/data/products.ts`), update the alt texts in `src/i18n/messages.ts` and the credits in `src/data/products.ts`.

## Deploying

The build is a static folder (`dist/`). Nothing is published automatically.

**Vercel or Netlify**: import the repository, keep the defaults (`npm run build`, output `dist`), and set `VITE_SITE_URL` to the final domain. `netlify.toml` is included.

**GitHub Pages**: set `VITE_SITE_URL` (`https://<user>.github.io`) and `VITE_BASE` (`/<repository-name>/`), then run the manual workflow in `.github/workflows/deploy-pages.yml`. Locally:

```bash
VITE_SITE_URL=https://<user>.github.io VITE_BASE=/<repository-name>/ npm run build
```

**Before going live**, also replace the demonstration details in `src/data/site.ts` and `src/i18n/messages.ts` (address, email, phone) and add `address`, `telephone` and `openingHours` to the JSON-LD in `index.html` once they are real.

## Project structure

```text
src/
├── assets/
│   ├── brand/            Logo and the three window-control icons (supplied by the client)
│   ├── images/           Pixel-art SVGs (generated by `npm run art`)
│   ├── sprites/          Animation sprite sheets: mascot, steam, frost, bean, spark, firework
│   └── photos/           Real photographs for the card backs
├── components/
│   ├── layout/           Header, MobileMenu, Footer, Logo
│   ├── sections/         Hero, MenuSection, AboutSection, DeveloperSection,
│   │                     GallerySection, LocationSection
│   └── ui/               RetroButton, WindowControls, CoffeeCard, CartDrawer, CartAnnouncer,
│                         NoticeDialog, LanguageSwitcher, BackToTop, Reveal, PixelStrip, PixelTrail
├── context/              CartProvider (+ context object)
├── data/                 products.ts (prices, images, photos, credits), site.ts
├── hooks/                useCart, useI18n, useSmoothScroll, useModalDialog, useInView,
│                         useFlash, useScrolledPast, useActiveSection, usePixelClicks
├── i18n/                 messages.ts (pt-BR + en), provider, language helpers
├── lib/                  cart reducer, storage, css helper, pixelFx (sparks, bean toss)
├── types/                Shared types
├── App.tsx · main.tsx · index.css
scripts/
├── generate-art.mjs      Pixel-art generator (canvas, cups, scenes, sprites), mapped to the logo palette
├── generate-social.mjs   Open Graph image + Apple touch icon via headless Chrome
├── art/ · social/        Generator internals and HTML templates
public/                   favicon (the logo), og-image.png, apple-touch-icon.png
```

## Engineering notes

**Cards.** `CoffeeCard` has two faces in one CSS grid cell (`backface-visibility: hidden`, a 3D `rotateY`). Hover is mouse-only; the camera button (`aria-pressed`) covers keyboard and touch. The hidden face is `inert`, so it never takes focus or is read by assistive technology, and both faces carry the "add" action.

**Sprites.** Each animation is one SVG with its frames side by side (`scripts/art/sprites.mjs`). CSS plays it by moving `background-position-x` with `steps(n)` and `image-rendering: pixelated`, so there is no JavaScript per frame and the motion looks like a real 8-bit sprite. A sprite sets `--fw`, `--fh`, `--frames` and `--scale`. The click sparks and the flying bean are tiny DOM nodes created in `src/lib/pixelFx.ts`; the bean's arc is a Web Animations keyframe path snapped to a 4px grid, and everything removes itself when it ends. The mascot's run starts when the strip scrolls into view.

**Hard shadows.** The headline and the logo read two CSS custom properties (`--sx`, `--sy`, registered with `@property` so they transition). A pointer handler nudges them, throttled with `requestAnimationFrame`; touch devices and reduced-motion users keep the default shadow.

**Smooth scroll.** Lenis handles inertia and anchor jumps; sections own their `scroll-margin-top`, so they land just below the sticky header. Wheel events over dialogs are left alone, and every anchor is still a real link.

**State.** The cart is a pure reducer (`src/lib/cart.ts`) behind a small context. Data read from `localStorage` is treated as untrusted. Prices are integers in centavos.

**Modals.** The order drawer, mobile menu and notices use the native `<dialog>`, so focus trapping, the inert background, Escape to close and focus restoration come from the browser.

**Accessibility (WCAG 2.2 AA target).** Skip link, landmarks, one `h1`, ordered headings, visible 3px focus ring (white on dark sections), 44px touch targets, `aria-current` on the active section, live region for cart updates, meaningful `alt` text (decorative chrome is `aria-hidden`), `lang` per language.

**Performance.** About 92 kB of JavaScript (gzip), 8 kB of CSS, illustrations of 1 to 12 kB, four photographs of 19 to 96 kB (WebP, lazy-loaded). Images reserve their space, so they cause no layout shift.

## Credits

Illustrations, copy and code are original to this project; the logo and the window-control icons were supplied by the client. Fonts: Press Start 2P and Silkscreen (SIL Open Font License) from Google Fonts. Icons: Lucide (ISC). Photographs: see above.
