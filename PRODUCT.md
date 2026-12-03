# Product

<!-- impeccable:product-schema 1 -->

<!-- Every fact below comes from the user's written brief and later messages. -->

## Platform

web

## Stack

Vite, React, TypeScript, Tailwind CSS, Lucide React icons, Lenis (smooth scrolling), Google Fonts via CDN. shadcn/ui only where a component clearly earns it. No Next.js, backend, database or authentication. Chosen by the user.

## Users

- Primary: people judging a frontend portfolio (recruiters, hiring managers, clients) who open the page, scan it for craft, and try the cart, the language switch and the keyboard.
- In the fiction: developers, designers and students who want a quiet table, good coffee and a power outlet.

## Product Purpose

404COFFEENOTFOUND is a fictional specialty café. The site is a single-page landing page built as a professional frontend portfolio piece. It must look like a real brand, work like a real page (menu, cart, navigation, two languages) and show clean engineering: semantic HTML, accessibility, SEO and performance.

## Positioning

The café is presented as a 404 error page that turns out to be a café: "Coffee not found. Please brew again." The brand mark is a file icon holding a coffee mug.

## Operating Context

Single page with anchor navigation (Menu, About, Location). Static data, no checkout. The cart is client-side, persisted in localStorage, and simulates an order. Content is in Brazilian Portuguese (primary) and English (secondary), switchable on the page; prices are in Brazilian reais.

## Capabilities and Constraints

- Sections: header, hero, coffee menu (Espresso, Cappuccino, Latte, Cold Brew), story, coffee for developers, space gallery, location and contact, footer.
- Menu cards flip on hover to show a real photograph of the drink; the front shows a pixel-art illustration.
- Cart: add, change quantity, remove, total, localStorage persistence, drawer, simulated order.
- Fictional business. Address, hours, phone and email are demonstration values. Map and WhatsApp buttons must not point at real addresses or numbers.
- The photographs are free-licence stand-ins from Wikimedia Commons, credited in the footer; they are meant to be replaced with the café's own.
- Canonical URL, sitemap and Open Graph URLs are placeholders until a real domain exists.
- Do not publish or run Git operations without the user's approval.

## Brand Commitments

- Name: 404COFFEENOTFOUND. Concept line: "Coffee not found. Please brew again."
- The logo supplied by the user (a document icon with a black mug and coffee beans, lavender steam) is the brand mark and sets the palette: black #000000, white #FFFFFF, lavender haze #D1D2DE, fog #E3E3E3, graphite #1F1F1F, page background #FCFCFC. The interface stays monochrome; colour appears only in the real photographs.
- Type (pinned by the user): Press Start 2P (primary) and Silkscreen (secondary).
- The user's mockup sets the first screen: a stacked "404 COFFEE NOT FOUND" headline in hard-shadowed pixel type, the three window controls (minimize, maximize, close) at the top right, and the logo.
- Retro-OS details stay: hard offset shadows, bevel-free square buttons that press into their shadow, title-bar windows.

## Evidence on Hand

Nothing real: no customers, no reviews, no address. Nothing of that kind may be invented as fact. The café itself is declared fictional on the page.

## Product Principles

- The 404 joke is the identity; it never costs clarity. A visitor must still find the menu, the hours and the order button at once.
- Monochrome interface, colourful drinks. Colour is earned by the product.
- Retro in the details, contemporary in the layout.
- Everything works: keyboard, touch, reduced motion, persistence, both languages.
- Nothing is presented as real that is not real.

## Accessibility & Inclusion

WCAG 2.2 AA within scope: full keyboard use, visible focus, contrast, native elements first, modal focus management, Escape to close, live announcements for cart changes, `prefers-reduced-motion` respected, correct `lang` per language.
