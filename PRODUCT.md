# Product

<!-- impeccable:product-schema 1 -->

<!-- Every fact below comes from the user's written brief. No interview round was run: the brief already answers users, purpose, stack, constraints and brand. Inferences are marked (inferred). -->

## Platform

web

## Stack

Vite, React, TypeScript, Tailwind CSS, Lucide React icons, Google Fonts via CDN. shadcn/ui only where a component clearly earns it. No Next.js, backend, database or authentication. Chosen by the user.

## Users

- Primary: people judging a frontend portfolio (recruiters, hiring managers, clients) who open the page, scan it for craft, and try the cart and the keyboard (inferred).
- In the fiction: developers, designers and students who want a quiet table, good coffee and a power outlet.

## Product Purpose

404COFFEENOTFOUND is a fictional specialty café. The site is a single-page landing page built as a professional frontend portfolio piece. It must look like a real brand, work like a real page (menu, cart, navigation) and show clean engineering: semantic HTML, accessibility, SEO and performance.

## Positioning

The café is presented as a 404 error page that turns out to be a café: "Coffee not found. Please brew again." No other café can truthfully claim that joke as its identity.

## Operating Context

Single page with anchor navigation (Menu, About, Location). Static data, no checkout. The cart is client-side, persisted in localStorage, and simulates an order. Content is in Brazilian Portuguese (primary) and English (secondary), switchable on the page; prices are in Brazilian reais.

## Capabilities and Constraints

- Sections: header, hero, coffee menu (Espresso, Cappuccino, Latte, Cold Brew), story, coffee for developers, space gallery, location and contact, footer.
- Cart: add, change quantity, remove, total, localStorage persistence, drawer, simulated order.
- Fictional business. Address, hours, phone and email are demonstration values. Map and WhatsApp buttons must not point at real addresses or numbers.
- No stock photography is bundled. Imagery is original pixel-art SVG (inferred, because downloading third-party media was not authorised).
- Canonical URL, sitemap and Open Graph URLs are placeholders until a real domain exists.
- Do not publish or run Git operations without the user's approval.

## Brand Commitments

- Name: 404COFFEENOTFOUND. Concept line: "Coffee not found. Please brew again."
- Palette (pinned by the user): white #FFFFFF, light gray #E5E5E5, mid gray #BDBDBD, beige #F0E8D8, soft black #292929, coffee brown #6F4E37, caramel #C47A45. Interface stays neutral; colour comes from cups and drinks. Brown is never the dominant colour.
- Type (pinned): Pixelify Sans for logo and short titles, Outfit for text and UI, Silkscreen sparingly for status and codes.
- Buttons look like old browser and OS controls: square, bevelled, pixel type on selected ones.
- Pixel and retro-system details stay discreet, minimal and contemporary.

## Evidence on Hand

Nothing real: no photographs, no customers, no reviews, no address. Nothing of that kind may be invented as fact. The café itself is declared fictional on the page.

## Product Principles

- The 404 joke is the identity; it never costs clarity. A visitor must still find the menu, the hours and the order button at once.
- Neutral interface, colourful cups. Colour is earned by the product.
- Retro in the details (bevels, pixel type, cursor), contemporary in the layout (space, restraint, speed).
- Everything works: keyboard, touch, reduced motion, persistence.
- Nothing is presented as real that is not real.

## Accessibility & Inclusion

WCAG 2.2 AA within scope: full keyboard use, visible focus, contrast, native elements first, modal focus management, Escape to close, live announcements for cart changes, `prefers-reduced-motion` respected.
