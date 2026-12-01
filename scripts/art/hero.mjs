import { C, Canvas, toSVG } from './canvas.mjs'
import { drawCup, steamLayer } from './cup.mjs'

const W = 124
const H = 58

function drawFour(cv, x, y, color) {
  const w = 32
  const stroke = 8
  const armH = 26
  // right stem
  cv.rect(x + 20, y, stroke, 40, color)
  // crossbar
  cv.rect(x, y + 26, w, stroke, color)
  // stepped diagonal arm
  for (let j = 0; j < armH + 2; j++) {
    const left = Math.round(15 - (15 * j) / (armH + 1))
    cv.rect(x + left, y + j, stroke, 1, color)
  }
}

export function heroSVG() {
  const base = new Canvas(W, H)
  const digitsTop = 18
  drawFour(base, 0, digitsTop, C.ink)
  drawFour(base, W - 32, digitsTop, C.ink)

  drawCup(base, {
    x: 38,
    top: 19,
    w: 36,
    h: 39,
    ry: 5,
    baseCurve: 6,
    body: { base: C.vermilion, light: C.vermL, dark: C.vermD, rim: C.vermL },
    liquid: { edge: C.caramelL, base: C.brownD, shine: C.cream },
    handle: { dx: 3, dy: 12, rx: 9, ry: 10, thick: 4, color: C.vermilion, dark: C.vermD },
  })

  const steam = steamLayer(
    W,
    H,
    [
      { x: 47, phase: 0 },
      { x: 55, phase: 1.7 },
      { x: 63, phase: 3.1 },
    ],
    2,
    14,
  )

  const style = `
.steam{animation:rise 2.6s steps(8,end) 2;transform-box:fill-box}
@keyframes rise{0%{transform:translateY(3px);opacity:0}25%{opacity:1}100%{transform:translateY(-4px);opacity:0}}
@media (prefers-reduced-motion:reduce){.steam{animation:none}}`

  return toSVG({
    width: W,
    height: H,
    title: '404 with a coffee mug in place of the zero',
    style,
    layers: [{ canvas: base }, { canvas: steam, attrs: 'class="steam"' }],
  })
}

export { W as HERO_W, H as HERO_H }

export function faviconSVG() {
  const cv = new Canvas(16, 16)
  cv.blit(
    [
      '................',
      '....g..g........',
      '.....g..g.......',
      '....g..g........',
      '..VVVVVVVV......',
      '..VBBBBBBV......',
      '..LRRRRRRD......',
      '..LRRRRRRDRRR...',
      '..LRRRRRRDR..R..',
      '..LRRRRRRDR..D..',
      '..LRRRRRRDRRDD..',
      '..LRRRRRRD......',
      '..LRRRRRRD......',
      '..RRRRRRDD......',
      '...DDDDDD.......',
      '................',
    ],
    { g: C.g4, V: C.vermL, B: C.brownD, L: C.vermL, R: C.vermilion, D: C.vermD },
    0,
    0,
  )
  return toSVG({ width: 16, height: 16, title: '404COFFEENOTFOUND', layers: [{ canvas: cv }] })
}
