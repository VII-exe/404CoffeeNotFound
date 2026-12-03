---
name: 404COFFEENOTFOUND
description: A 404 error page played as a retro operating system, drawn only in the black, white and lavender haze of its logo.
colors:
  ink: '#000000'
  ink-soft: '#3d3e4d'
  paper: '#fcfcfc'
  white: '#ffffff'
  haze: '#d1d2de'
  haze-deep: '#9fa0b2'
  fog: '#e3e3e3'
  graphite: '#1f1f1f'
typography:
  hero-title:
    fontFamily: "'Press Start 2P', 'Courier New', monospace"
    fontSize: 'clamp(1.75rem, 10.6vw, 5.25rem)'
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: '0.3em'
  headline:
    fontFamily: "'Press Start 2P', 'Courier New', monospace"
    fontSize: 'clamp(1.0625rem, 3.2vw, 2rem)'
    fontWeight: 400
    lineHeight: 1.5
  statement:
    fontFamily: "'Press Start 2P', 'Courier New', monospace"
    fontSize: 'clamp(0.9375rem, 2.7vw, 1.75rem)'
    fontWeight: 400
    lineHeight: 1.7
  title:
    fontFamily: "'Press Start 2P', 'Courier New', monospace"
    fontSize: '0.8125rem'
    fontWeight: 400
    lineHeight: 1.375
  body:
    fontFamily: "'Press Start 2P', 'Courier New', monospace"
    fontSize: '0.75rem'
    fontWeight: 400
    lineHeight: 2
  button:
    fontFamily: "'Press Start 2P', 'Courier New', monospace"
    fontSize: '0.625rem'
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Silkscreen, 'Press Start 2P', monospace"
    fontSize: '0.9375rem'
    fontWeight: 400
    lineHeight: 1.375
  label:
    fontFamily: "Silkscreen, 'Press Start 2P', monospace"
    fontSize: '0.8125rem'
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: '0.06em'
rounded:
  none: '0px'
spacing:
  hair: '3px'
  xs: '0.5rem'
  sm: '1rem'
  md: '1.5rem'
  lg: '2.5rem'
  section: '5rem'
components:
  button-primary:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.white}'
    typography: '{typography.button}'
    rounded: '{rounded.none}'
    padding: '0.75rem 1.125rem'
    height: '2.75rem'
  button-primary-hover:
    backgroundColor: '{colors.graphite}'
  button-secondary:
    backgroundColor: '{colors.white}'
    textColor: '{colors.ink}'
    typography: '{typography.button}'
    rounded: '{rounded.none}'
    padding: '0.75rem 1.125rem'
    height: '2.75rem'
  button-secondary-hover:
    backgroundColor: '{colors.haze}'
  button-ghost:
    backgroundColor: 'transparent'
    textColor: '{colors.ink}'
    typography: '{typography.button}'
    rounded: '{rounded.none}'
    padding: '0.75rem 1.125rem'
  window:
    backgroundColor: '{colors.white}'
    textColor: '{colors.ink}'
    rounded: '{rounded.none}'
  window-bar:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.white}'
    typography: '{typography.label}'
    padding: '0.25rem 0.5rem'
    height: '1.875rem'
  window-control:
    backgroundColor: '{colors.white}'
    textColor: '{colors.ink}'
    width: '3.5rem'
    height: '3.0625rem'
  window-control-hover:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.white}'
  card-stage:
    backgroundColor: '{colors.fog}'
    rounded: '{rounded.none}'
  terminal:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.white}'
    rounded: '{rounded.none}'
---

# Design System: 404COFFEENOTFOUND

## Overview

**Creative North Star: "The Operating System That Lost the Page"**

A 404 error page that turns out to be a specialty cafe, performed as a retro operating system. Everything on screen is a window, a title bar, a button on a hard shadow, or a terminal line. The interface speaks only in the palette of the supplied logo: pure black, pure white and a lavender-grey haze. Colour is never part of the chrome; it appears only inside the real photographs on the back of each product card.

Density is airy and structural. Type is pixel type from end to end, set large and loose on a near-white page, separated by 3px black borders and a dithered checker rule. Depth is never soft: every raised thing carries a hard offset shadow with zero blur, and the headline's own shadow follows the pointer like a lamp over a desk. Interaction feels mechanical, with buttons that drop into their shadows and window controls that invert.

Divergence from the direction contract's language: the hero title is fitted per line with a `--chars` count, which drives the typewriter step count; there is no `--max-chars` property in the build.

**Key Characteristics:**

- Monochrome from the logo: black, white, haze, fog, graphite, nothing else in the interface.
- Pixel type everywhere: Press Start 2P for reading, Silkscreen for labels, title bars and captions.
- Square, 3px black borders and zero-blur offset shadows only.
- Real photographs carry all of the colour, hidden on the back face of flip cards.
- Motion is stepped and mechanical, and every bit of it is gated by `prefers-reduced-motion`.

## Colors

A closed, achromatic palette with a faint cool lavender tint in the greys, lifted straight from the logo.

### Primary

- **Ink Black** (#000000): borders, text, title bars, primary buttons, hard shadows, the scroll-progress bar, the block cursor and the LED.

### Secondary

- **Haze Lavender** (#d1d2de): the hero headline's soft text-shadow, secondary-button hover, the About band, cart footer and dither on card stages.
- **Deep Haze** (#9fa0b2): shadow colour for primary buttons, dark-surface shadows and gallery figures.

### Neutral

- **Paper** (#fcfcfc): the page ground. Not pure white, so white windows read as lifted.
- **White** (#ffffff): window bodies, secondary buttons, flip-card faces, text on black.
- **Fog** (#e3e3e3): card image stages, the Location band, cart thumbnails.
- **Graphite** (#1f1f1f): the terminal block, primary-button hover, and the shadow of headlines on dark.
- **Ink Soft** (#3d3e4d): secondary captions and descriptions.

### Named Rules

**The Logo-Only Rule.** Every interface colour is one of the eight values above. A ninth colour is a defect, not an accent.

**The Colour-Lives-In-Photographs Rule.** Hue exists only inside the four real photographs on the card backs. Chrome, illustration and type stay achromatic; the pixel-art SVGs are mapped to the logo palette too.

## Typography

**Display Font:** Press Start 2P (with Courier New, monospace)
**Body Font:** Press Start 2P (same stack; there is no second reading face)
**Label/Mono Font:** Silkscreen (with Press Start 2P, monospace)

**Character:** An 8-bit bitmap face used at full strength, with a smaller, tidier bitmap face for the OS furniture. Anti-aliasing is switched off on the body (`-webkit-font-smoothing: none`, `optimizeSpeed`) so edges stay crisp.

### Hierarchy

- **Hero title** (400, clamp 1.75rem to 5.25rem, 1.2, 0.3em tracking): the 404 headline, typed in line by line, sized to its column.
- **Headline** (400, clamp 1.0625rem to 2rem, 1.5): section titles; text-shadow 0.1em 0.06em in haze.
- **Statement** (400, clamp 0.9375rem to 1.75rem, 1.7): the long story statement, white shadow on haze.
- **Title** (400, 0.8125rem, 1.375): product names.
- **Body** (400, 0.75rem, 2): prose at generous leading; prices use tabular numerals.
- **Button** (400, 0.625rem, uppercase; 0.5625rem small): all actions.
- **Caption** (Silkscreen, 0.9375rem, snug, Ink Soft): descriptions and subtitles.
- **Label** (Silkscreen, 0.8125rem, 0.06em, uppercase): title bars, status lines.

### Named Rules

**The Pixel-Type-Everywhere Rule.** No other family ever appears: no serif, no system sans, no icon font. Headlines, body and buttons are Press Start 2P; labels, title bars and captions are Silkscreen.

**The Fit-The-Column Rule.** The title is sized so that each line fits its column in either language; its per-line `--chars` count also sets the typewriter step count.

## Layout

A single centred `.wrap` container, max 80rem, with side padding 1rem, 1.5rem from 40rem and 2.5rem from 64rem. Sections are 12-column grids at large widths (hero 7 columns of title to 5 of logo; About 4 columns of text on the right) and stack below 64rem. Section padding is generous (5rem to 6rem vertical). The hero fills the first viewport (`100svh` minus the header). Bands alternate paper, haze and fog, separated by 3px black rules or the dithered `.pixel-rule`. Touch targets are 44px or taller; small controls extend their hit area with an invisible pseudo-element.

## Elevation & Depth

Depth is structural and hard. There is no blur, no glow, no translucency; separation comes from 3px black borders plus offset shadows in solid ink or deep haze.

### Shadow Vocabulary

- **Button rest** (`box-shadow: 4px 3px 0 ink`; deep haze on primary and on dark): a button sitting on its shadow.
- **Button hover** (`6px 5px 0`, translate -1px -1px): lifts 1px.
- **Button active** (`0 0 0`, translate 4px 3px): drops flat into the shadow.
- **Figure and window** (`8px 6px 0 ink`; `6px 5px 0 haze-deep` on the gallery): framed images and the map window.
- **Notice dialog** (`8px 6px 0 ink`).
- **Headline** (`text-shadow: 0.1em 0.06em 0 haze`; the hero uses `calc(var(--sx) * 1em) calc(var(--sy) * 1em) 0 ink`, with the registered `--sx` and `--sy` defaulting to 0.11 and 0.07 and following the mouse pointer; the hero logo uses the same pair in a `drop-shadow`).

### Named Rules

**The Hard-Shadow-Only Rule.** Shadows have zero blur and a down-right offset. A soft or blurred shadow is wrong in this world.

**The Pointer-Lamp Rule.** Only the hero's headline and logo shadows move with the pointer, mouse only, and never under reduced motion.

## Shapes

Square. Every border radius is 0. Borders are 3px solid ink (white on dark surfaces); the checkerboard dither (a conic-gradient at 4px, or 8px in haze on card stages) is the only texture. The block cursor (0.5em by 0.9em) and the square LED (0.75rem) repeat the form. Pixel art renders with `image-rendering: pixelated`.

## Components

### Buttons

- **Shape:** Square with a 3px ink edge and a hard 4px 3px shadow; minimum height 2.75rem.
- **Primary:** Ink fill, white text, deep-haze shadow; on dark surfaces it flips to white fill, ink text.
- **Secondary (default):** White fill, ink text, ink shadow.
- **Ghost:** Transparent, no shadow; hover fills haze.
- **Hover / Active:** Secondary hover fills haze and lifts 1px; primary hover fills graphite; active translates 4px 3px into its own shadow in 40ms. Disabled drops to 45% opacity.

### Window

- **Chrome:** A 3px ink border around white. The title bar is an ink strip (1.875rem min) with Silkscreen uppercase white text and a focus ring that turns white.
- **Controls:** Minimize, maximize and close are built from the supplied SVGs in 3.5rem by 3.0625rem white tiles; hover, press and `aria-pressed` fill ink and invert the icon. They do real things (jump to menu, full screen, a 404 notice).

### Flip Card

- Two faces share one grid cell. The front shows a pixel-art illustration on a fog stage with a haze dither, name, price and add button; the back shows the real photograph.
- It rotates in 3D (`rotateY(180deg)`, 650ms) on mouse hover or via a camera toggle in the title bar that stays flipped when pressed. The hidden face is `inert`. Under reduced motion the faces swap by opacity in 150ms.

### Terminal

- A graphite block with a white 3px border and a deep-haze hard shadow. Lines type in on view and a block cursor blinks.

### Dialogs

- Native `<dialog>` is used for the order drawer (slides from the right, 28rem), the full-screen menu and the notices (scale in), each with a 3px ink border and a 50% black backdrop. Page scroll locks while one is open.

### Links and Navigation

- `.link-draw` draws a 3px underline in 5 steps on hover, focus and current. The sticky header and footer reuse the same 3px rules and Press Start 2P labels. A fixed back-to-top button is a retro button.

### Dither Rule and Scroll Progress

- `.pixel-rule` is a 4px checker divider. A 5px ink bar at the top of the viewport grows with `animation-timeline: scroll(root block)`.

### Named Rules

**The Press-Into-Shadow Rule.** Every raised control sits on a hard shadow and presses into it; nothing floats.

**The Stepped-Motion Rule.** Motion uses `steps()` for typing, cursor, link underline and image hops. Eased curves are limited to short UI transitions, and all of it sits under `prefers-reduced-motion: no-preference`. Lenis smooth scrolling is off under reduced motion, and the typewriter, reveals, scroll progress and flip rotation reduce to static or opacity swaps.

## Do's and Don'ts

### Do:

- **Do** draw every interface surface from the eight logo values, using ink for edges and text.
- **Do** keep every corner square and every border 3px.
- **Do** give raised elements a zero-blur offset shadow in ink or deep haze, and let them press into it on `:active`.
- **Do** set reading text in Press Start 2P and labels, title bars and captions in Silkscreen.
- **Do** show real photographs only on card backs and figures, and pair every motion with a `prefers-reduced-motion` fallback.
- **Do** use native `<dialog>` for overlays and mark hidden flip faces `inert`.

### Don't:

- **Don't** introduce a hue, gradient, blur, glow, rounded corner or soft shadow.
- **Don't** use a serif, a system sans, or an icon font for text.
- **Don't** colour the chrome or the pixel-art illustrations; colour belongs to photographs.
- **Don't** animate anything outside `prefers-reduced-motion: no-preference`.

_Not canonized: the build carries `lucide-react` glyph icons (the camera toggle and cart-style actions) alongside the supplied window-control SVGs; these are a craft-floor defect, not a rule for new surfaces._
