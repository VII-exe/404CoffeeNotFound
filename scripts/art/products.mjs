import { C, Canvas, toSVG } from './canvas.mjs'
import { drawCup, drawHeart, drawLeaf, steamLayer } from './cup.mjs'

const S = 56

function wrap(title, base, steam) {
  return toSVG({
    width: S,
    height: S,
    title,
    layers: [{ canvas: base }, { canvas: steam }],
  })
}

const saucerWhite = { base: C.white, light: C.paper, dark: C.g3 }

export function espressoSVG() {
  const cv = new Canvas(S, S)
  cv.ellipse(28, 50, 22, 3, C.beige2) // contact shadow
  drawCup(cv, {
    x: 14,
    top: 26,
    w: 26,
    h: 24,
    ry: 4,
    baseCurve: 5,
    body: { base: C.cobalt, light: C.cobL, dark: C.cobD, rim: C.cobL },
    liquid: { edge: C.caramelL, base: C.brownD, shine: C.cream },
    handle: { dx: 2, dy: 8, rx: 6, ry: 6, thick: 3, color: C.cobalt, dark: C.cobD },
    saucer: { ...saucerWhite, extra: 7, ry: 3, lift: 1 },
  })
  // spoon
  cv.rect(40, 46, 8, 1, C.g4)
  cv.rect(48, 45, 2, 3, C.g4)
  const steam = steamLayer(
    S,
    S,
    [
      { x: 24, phase: 0.4 },
      { x: 31, phase: 2.2 },
    ],
    8,
    14,
  )
  return wrap('Espresso in a cobalt cup on a white saucer', cv, steam)
}

export function cappuccinoSVG() {
  const cv = new Canvas(S, S)
  cv.ellipse(28, 51, 24, 3, C.beige2)
  drawCup(cv, {
    x: 11,
    top: 24,
    w: 32,
    h: 26,
    ry: 5,
    baseCurve: 6,
    body: { base: C.butter, light: C.butL, dark: C.butD, rim: C.butL },
    liquid: { edge: C.cream, base: C.cream, shine: C.white },
    handle: { dx: 3, dy: 9, rx: 7, ry: 7, thick: 3, color: C.butter, dark: C.butD },
    saucer: { ...saucerWhite, extra: 7, ry: 3.5, lift: 1 },
  })
  drawHeart(cv, 27.5, 29.5, C.caramel)
  const steam = steamLayer(
    S,
    S,
    [
      { x: 22, phase: 1.1 },
      { x: 31, phase: 2.8 },
    ],
    6,
    15,
  )
  return wrap('Cappuccino with a heart in the foam, in a butter-yellow cup', cv, steam)
}

export function latteSVG() {
  const cv = new Canvas(S, S)
  cv.ellipse(28, 52, 21, 3, C.beige2)
  drawCup(cv, {
    x: 14,
    top: 15,
    w: 28,
    h: 37,
    ry: 5,
    baseCurve: 5,
    body: { base: C.sage, light: C.sageL, dark: C.sageD, rim: C.sageL },
    liquid: { edge: C.cream, base: C.caramelL, shine: C.white },
    handle: { dx: 3, dy: 14, rx: 8, ry: 9, thick: 3, color: C.sage, dark: C.sageD },
  })
  drawLeaf(cv, 28, 20.5, C.caramel)
  const steam = steamLayer(
    S,
    S,
    [
      { x: 22, phase: 0.2 },
      { x: 31, phase: 2.0 },
    ],
    0,
    12,
  )
  return wrap('Latte with leaf art in a tall sage-green mug', cv, steam)
}

export function coldBrewSVG() {
  const cv = new Canvas(S, S)
  cv.ellipse(28, 52, 17, 3, C.beige2)
  // glass body
  const gx = 17
  const gTop = 12
  const gW = 22
  const gH = 40
  cv.rect(gx, gTop, gW, gH - 3, C.skyL)
  cv.ellipse(gx + gW / 2, gTop + gH - 3, gW / 2, 3, C.skyL)
  // liquid
  cv.rect(gx + 2, gTop + 7, gW - 4, gH - 12, C.brownD)
  cv.ellipse(gx + gW / 2, gTop + gH - 5, gW / 2 - 2, 2.5, C.brownD)
  cv.dither(gx + 2, gTop + 7, gW - 4, 4, C.brown, C.brownD)
  cv.rect(gx + 2, gTop + 7, gW - 4, 1, C.caramelL)
  // ice cubes
  const cube = (x, y) => {
    cv.rect(x, y, 6, 6, C.skyL)
    cv.rect(x, y, 6, 1, C.white)
    cv.rect(x, y, 1, 6, C.white)
    cv.rect(x + 5, y + 1, 1, 5, C.sky)
    cv.rect(x + 1, y + 5, 5, 1, C.sky)
  }
  cube(19, 17)
  cube(27, 21)
  cube(21, 29)
  cube(30, 33)
  // glass highlights and rim
  cv.rect(gx + 1, gTop + 3, 1, 28, C.white)
  cv.rect(gx + gW - 2, gTop + 3, 1, 26, C.sky)
  cv.rect(gx, gTop, gW, 1, C.white)
  cv.rect(gx, gTop, 1, 3, C.white)
  cv.rect(gx + gW - 1, gTop, 1, 3, C.sky)
  // vermilion straw
  for (let j = 0; j < 30; j++) {
    const stripe = Math.floor(j / 3) % 2 === 0
    cv.rect(33, 6 + j, 2, 1, stripe ? C.vermilion : C.white)
  }
  cv.rect(27, 4, 8, 2, C.vermilion)
  cv.rect(27, 6, 2, 2, C.vermilion)
  // condensation
  ;[
    [19, 36],
    [35, 28],
    [23, 43],
    [33, 44],
  ].forEach(([x, y]) => cv.set(x, y, C.white))
  const steam = new Canvas(S, S)
  // cold drink: little frost sparkles instead of steam
  ;[
    [12, 16],
    [44, 20],
    [10, 30],
    [46, 38],
  ].forEach(([x, y]) => {
    steam.set(x, y, C.sky)
    steam.set(x - 1, y, C.skyL)
    steam.set(x + 1, y, C.skyL)
    steam.set(x, y - 1, C.skyL)
    steam.set(x, y + 1, C.skyL)
  })
  return wrap('Cold brew over ice in a tall glass with a red straw', cv, steam)
}
