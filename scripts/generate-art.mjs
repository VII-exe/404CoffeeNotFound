// Generates every illustration used by the site as a small, crisp SVG.
// Usage: npm run art
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { faviconSVG, heroSVG } from './art/hero.mjs'
import { cappuccinoSVG, coldBrewSVG, espressoSVG, latteSVG } from './art/products.mjs'
import {
  brewingSVG,
  facadeSVG,
  loungeSVG,
  mapSVG,
  meetingSVG,
  workTablesSVG,
} from './art/scenes.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'src', 'assets', 'images')
mkdirSync(out, { recursive: true })

const files = {
  '404coffeenotfound-hero-404-mug.svg': heroSVG(),
  '404coffeenotfound-espresso.svg': espressoSVG(),
  '404coffeenotfound-cappuccino.svg': cappuccinoSVG(),
  '404coffeenotfound-latte.svg': latteSVG(),
  '404coffeenotfound-cold-brew.svg': coldBrewSVG(),
  '404coffeenotfound-cozy-corner.svg': loungeSVG(),
  '404coffeenotfound-work-tables.svg': workTablesSVG(),
  '404coffeenotfound-espresso-bar.svg': brewingSVG(),
  '404coffeenotfound-meeting-room.svg': meetingSVG(),
  '404coffeenotfound-storefront.svg': facadeSVG(),
  '404coffeenotfound-location-map.svg': mapSVG(),
}

for (const [name, svg] of Object.entries(files)) {
  writeFileSync(join(out, name), svg)
  console.log(`${name}  ${(svg.length / 1024).toFixed(1)} kB`)
}

writeFileSync(join(root, 'public', 'favicon.svg'), faviconSVG())
console.log('favicon.svg  (public)')
