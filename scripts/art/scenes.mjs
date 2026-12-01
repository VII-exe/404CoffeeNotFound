import { C, Canvas, toSVG } from './canvas.mjs'
import { text, textWidth, tiny } from './font.mjs'

const W = 128
const H = 80

function scene(title, cv) {
  return toSVG({ width: W, height: H, title, layers: [{ canvas: cv }] })
}

function mug(cv, x, y, body, dark, coffee = C.brownD) {
  cv.rect(x, y, 5, 5, body)
  cv.rect(x + 4, y, 1, 5, dark)
  cv.rect(x + 1, y, 3, 1, coffee)
  cv.set(x + 5, y + 1, body)
  cv.set(x + 6, y + 1, body)
  cv.set(x + 6, y + 2, dark)
  cv.set(x + 6, y + 3, dark)
  cv.set(x + 5, y + 3, dark)
}

function plant(cv, x, y, potColor, potDark) {
  // pot sits on y, leaves grow upward
  cv.rect(x, y - 7, 10, 7, potColor)
  cv.rect(x + 8, y - 7, 2, 7, potDark)
  cv.rect(x - 1, y - 8, 12, 2, potDark)
  cv.ellipse(x + 5, y - 16, 4, 7, C.sage)
  cv.ellipse(x + 1, y - 13, 3, 5, C.sageD)
  cv.ellipse(x + 9, y - 14, 3, 6, C.sageD)
  cv.rect(x + 5, y - 22, 1, 12, C.sageD)
}

function wall(cv, floorY) {
  cv.rect(0, 0, W, floorY, C.beige)
  cv.rect(0, floorY - 3, W, 3, C.beige2)
  cv.rect(0, floorY, W, H - floorY, C.g2)
  for (let y = floorY + 4; y < H; y += 7) cv.rect(0, y, W, 1, C.g1)
  cv.dither(0, floorY, W, 1, C.g3, C.g2)
}

function window(cv, x, y, w, h, cols = 2, rows = 2) {
  cv.rect(x - 2, y - 2, w + 4, h + 4, C.white)
  cv.rect(x, y, w, h, C.skyL)
  cv.rect(x, y + h - 6, w, 6, C.g2)
  cv.dither(x, y + h - 7, w, 1, C.g2, C.skyL)
  cv.rect(x + 3, y + 3, 7, 2, C.white)
  cv.rect(x + 5, y + 5, 7, 2, C.white)
  for (let i = 1; i < cols; i++) cv.rect(x + Math.round((w * i) / cols) - 1, y, 2, h, C.white)
  for (let j = 1; j < rows; j++) cv.rect(x, y + Math.round((h * j) / rows) - 1, w, 2, C.white)
  cv.rect(x - 4, y + h + 2, w + 8, 2, C.white)
  cv.rect(x - 4, y + h + 4, w + 8, 1, C.g3)
}

export function loungeSVG() {
  const cv = new Canvas(W, H)
  wall(cv, 58)

  window(cv, 10, 8, 30, 34)

  // wall art
  cv.rect(55, 13, 22, 22, C.ink)
  cv.rect(57, 15, 18, 18, C.beige2)
  tiny(cv, '404', 60, 22, C.ink)

  // rug
  cv.ellipse(72, 71, 46, 7, C.beige3)
  cv.ellipse(72, 71, 40, 5, C.beige2)
  cv.dither(32, 70, 80, 2, C.beige3, C.beige2)

  // plant (floor)
  plant(cv, 14, 74, C.caramel, C.caramelD)

  // glow + floor lamp
  for (let y = 12; y < 44; y++) {
    for (let x = 70; x < 104; x++) {
      const dx = (x - 87) / 15
      const dy = (y - 26) / 15
      if (dx * dx + dy * dy < 1 && (x + y) % 2 === 0 && cv.get(x, y) === C.beige)
        cv.set(x, y, C.cream)
    }
  }
  cv.rect(87, 34, 2, 28, C.ink2)
  cv.rect(83, 62, 10, 2, C.ink2)
  cv.rect(82, 22, 12, 3, C.butL)
  cv.rect(81, 25, 14, 4, C.butter)
  cv.rect(80, 29, 16, 3, C.butD)

  // side table
  cv.rect(58, 52, 18, 2, C.caramelL)
  cv.rect(58, 54, 18, 2, C.caramel)
  cv.rect(66, 56, 2, 10, C.ink2)
  cv.rect(62, 66, 10, 2, C.ink2)
  mug(cv, 61, 47, C.cobalt, C.cobD)
  cv.rect(69, 48, 8, 2, C.cobalt)
  cv.rect(69, 50, 8, 2, C.white)
  cv.rect(69, 48, 8, 1, C.cobL)

  // armchair
  const ox = -6
  cv.ellipse(111 + ox, 66, 19, 2, C.g3)
  cv.rect(98 + ox, 34, 26, 26, C.vermilion)
  cv.rect(98 + ox, 34, 26, 2, C.vermL)
  cv.rect(120 + ox, 36, 4, 24, C.vermD)
  cv.rect(94 + ox, 46, 8, 16, C.vermilion)
  cv.rect(94 + ox, 46, 8, 2, C.vermL)
  cv.rect(120 + ox, 46, 8, 16, C.vermD)
  cv.rect(94 + ox, 46, 3, 14, C.vermL)
  cv.rect(102 + ox, 50, 18, 8, C.butter)
  cv.rect(102 + ox, 50, 18, 2, C.butL)
  cv.rect(102 + ox, 56, 18, 2, C.butD)
  cv.rect(94 + ox, 61, 34, 3, C.vermD)
  cv.rect(96 + ox, 64, 3, 3, C.ink2)
  cv.rect(123 + ox, 64, 3, 3, C.ink2)

  return scene('Cozy corner with an armchair, a floor lamp and a window', cv)
}

export function workTablesSVG() {
  const cv = new Canvas(W, H)
  wall(cv, 60)

  window(cv, 74, 8, 44, 26, 3, 1)

  // pendant lamps
  ;[
    [22, C.white, C.g3],
    [52, C.vermilion, C.vermD],
    [96, C.white, C.g3],
  ].forEach(([x, a, b]) => {
    cv.rect(x, 0, 1, 12, C.ink2)
    cv.ellipse(x + 0.5, 15, 8, 5, a)
    cv.rect(x - 8, 15, 18, 3, a)
    cv.rect(x - 8, 17, 18, 1, b)
    cv.rect(x - 2, 18, 5, 2, C.cream)
  })

  // wifi sign
  cv.rect(10, 22, 18, 16, C.white)
  cv.rect(10, 22, 18, 1, C.g3)
  cv.blit(
    ['..#####..', '.#.....#.', '#..###..#', '..#...#..', '...###...', '.........', '....#....'],
    { '#': C.ink },
    14,
    26,
  )

  // long table
  cv.rect(6, 46, 116, 3, C.caramelL)
  cv.rect(6, 49, 116, 3, C.caramel)
  cv.rect(6, 52, 116, 1, C.caramelD)
  cv.rect(12, 53, 3, 25, C.ink2)
  cv.rect(113, 53, 3, 25, C.ink2)
  cv.rect(12, 62, 104, 1, C.ink2)

  // laptops
  const laptop = (x, label) => {
    cv.rect(x, 31, 24, 14, C.ink2)
    cv.rect(x + 1, 32, 22, 12, C.ink)
    cv.rect(x - 2, 45, 28, 2, C.g3)
    cv.rect(x - 2, 45, 28, 1, C.white)
    if (label) {
      tiny(cv, '404', x + 7, 35, C.vermL)
      cv.rect(x + 4, 41, 16, 1, C.g5)
    } else {
      cv.rect(x + 3, 34, 9, 1, C.sage)
      cv.rect(x + 5, 36, 13, 1, C.cobL)
      cv.rect(x + 5, 38, 7, 1, C.butter)
      cv.rect(x + 3, 40, 11, 1, C.white)
      cv.rect(x + 15, 40, 2, 1, C.vermL)
    }
  }
  laptop(24, false)
  laptop(70, true)

  mug(cv, 56, 41, C.vermilion, C.vermD)
  mug(cv, 52, 41, C.white, C.g3)
  mug(cv, 100, 41, C.butter, C.butD)

  // power strip + cable
  cv.rect(104, 44, 12, 2, C.ink2)
  cv.set(106, 44, C.vermL)
  cv.set(110, 44, C.g3)
  cv.set(113, 44, C.g3)
  cv.line(95, 45, 104, 45, C.ink2)

  // stools
  const stool = (x, seat, edge) => {
    cv.rect(x, 62, 18, 3, seat)
    cv.rect(x, 62, 18, 1, edge)
    cv.rect(x + 3, 65, 2, 12, C.ink2)
    cv.rect(x + 13, 65, 2, 12, C.ink2)
    cv.rect(x + 3, 71, 12, 1, C.ink2)
  }
  stool(36, C.g3, C.g2)
  stool(80, C.ink2, C.g5)

  return scene('Long work tables with laptops, power strip and pendant lamps', cv)
}

export function brewingSVG() {
  const cv = new Canvas(W, H)
  cv.rect(0, 0, W, 58, C.beige)
  cv.dither(0, 56, W, 2, C.beige2, C.beige)

  // shelves with bags and mugs
  cv.rect(4, 22, 32, 2, C.caramel)
  cv.rect(4, 40, 32, 2, C.caramel)
  const bag = (x, y, color, dark) => {
    cv.rect(x, y, 9, 12, color)
    cv.rect(x + 7, y, 2, 12, dark)
    cv.rect(x, y, 9, 2, dark)
    cv.rect(x + 2, y + 5, 5, 3, C.cream)
  }
  bag(6, 10, C.butter, C.butD)
  bag(16, 10, C.sage, C.sageD)
  bag(26, 10, C.vermilion, C.vermD)
  mug(cv, 7, 35, C.white, C.g3)
  mug(cv, 17, 35, C.cobalt, C.cobD)
  mug(cv, 26, 35, C.butter, C.butD)

  // chalkboard
  cv.rect(80, 6, 42, 28, C.caramel)
  cv.rect(82, 8, 38, 24, C.ink)
  cv.rect(86, 12, 18, 1, C.white)
  cv.rect(86, 16, 24, 1, C.g3)
  cv.rect(86, 20, 20, 1, C.g3)
  cv.rect(86, 24, 14, 1, C.g3)
  cv.rect(109, 12, 6, 6, C.white)
  cv.rect(109, 13, 4, 4, C.ink)
  cv.rect(115, 14, 2, 3, C.white)
  cv.set(111, 10, C.g3)
  cv.set(113, 9, C.g3)

  // espresso machine
  cv.rect(38, 24, 52, 4, C.g3)
  ;[42, 52, 62, 72, 82].forEach((x) => cv.rect(x, 20, 5, 4, C.white))
  cv.rect(38, 28, 52, 30, C.g3)
  cv.rect(38, 28, 52, 3, C.white)
  cv.rect(38, 28, 2, 30, C.white)
  cv.rect(86, 28, 4, 30, C.g4)
  cv.rect(38, 55, 52, 3, C.g5)
  ;[
    [50, 38],
    [78, 38],
  ].forEach(([x, y]) => {
    cv.ellipse(x, y, 4, 4, C.cream)
    cv.ellipse(x, y, 4, 4, C.cream)
    cv.rect(x - 1, y - 3, 1, 3, C.ink)
    cv.rect(x - 4, y + 3, 8, 1, C.g4)
  })
  cv.rect(40, 44, 48, 4, C.ink2)
  ;[
    [48, C.cobalt, C.cobD],
    [72, C.vermilion, C.vermD],
  ].forEach(([x, a, b]) => {
    cv.rect(x - 2, 44, 12, 5, C.g5)
    cv.rect(x + 3, 49, 2, 6, C.brown)
    cv.rect(x, 50, 8, 5, a)
    cv.rect(x + 6, 50, 2, 5, b)
    cv.rect(x + 1, 50, 6, 1, C.brownD)
  })
  cv.rect(94, 40, 2, 16, C.g4)
  cv.rect(94, 54, 4, 2, C.g4)

  // grinder
  cv.rect(14, 34, 14, 10, C.sageL)
  cv.dither(15, 36, 12, 8, C.brown, C.brownD)
  cv.rect(14, 33, 14, 1, C.white)
  cv.rect(12, 44, 18, 14, C.ink2)
  cv.rect(12, 44, 18, 2, C.ink)
  cv.rect(18, 50, 6, 3, C.butter)
  cv.rect(16, 55, 10, 3, C.g5)

  // pastry dome
  cv.ellipse(113, 52, 12, 10, C.skyL)
  cv.rect(101, 52, 24, 6, C.skyL)
  cv.ellipse(113, 52, 10, 8, C.cream)
  cv.rect(104, 50, 18, 8, C.cream)
  cv.rect(107, 52, 12, 5, C.caramelL)
  cv.rect(109, 51, 8, 2, C.caramel)
  cv.rect(101, 56, 24, 2, C.white)
  cv.rect(100, 50, 1, 6, C.white)

  // counter
  cv.rect(0, 58, W, 3, C.white)
  cv.rect(0, 61, W, 1, C.g3)
  cv.rect(0, 62, W, 18, C.ink2)
  for (let x = 4; x < W; x += 8) cv.rect(x, 62, 1, 18, C.ink)
  cv.dither(0, 62, W, 2, C.ink, C.ink2)

  // milk jug on counter
  cv.rect(98, 52, 6, 6, C.g3)
  cv.rect(98, 52, 6, 1, C.white)
  cv.set(104, 53, C.g4)
  cv.set(105, 54, C.g4)

  return scene('Espresso machine pulling two shots behind the counter', cv)
}

export function meetingSVG() {
  const cv = new Canvas(W, H)
  wall(cv, 62)

  // whiteboard with sticky notes
  cv.rect(10, 8, 62, 36, C.g3)
  cv.rect(12, 10, 58, 32, C.white)
  cv.rect(12, 42, 58, 2, C.g4)
  const note = (x, y, c) => {
    cv.rect(x, y, 9, 9, c)
    cv.rect(x + 2, y + 3, 5, 1, C.ink2)
    cv.rect(x + 2, y + 5, 4, 1, C.ink2)
  }
  note(16, 14, C.butter)
  note(30, 13, C.vermL)
  note(46, 15, C.sage)
  note(58, 13, C.cobL)
  note(22, 28, C.sage)
  note(38, 29, C.butter)
  cv.line(25, 23, 25, 27, C.ink2)
  cv.line(34, 22, 38, 28, C.ink2)
  cv.line(50, 24, 46, 29, C.ink2)
  cv.rect(52, 32, 12, 1, C.g4)
  cv.rect(52, 35, 8, 1, C.g4)

  // clock
  cv.ellipse(88, 18, 9, 9, C.ink2)
  cv.ellipse(88, 18, 7.5, 7.5, C.white)
  cv.rect(88, 12, 1, 6, C.ink)
  cv.rect(88, 18, 4, 1, C.ink)
  cv.set(88, 18, C.vermilion)

  // window
  window(cv, 100, 8, 22, 34, 1, 2)

  // plant
  plant(cv, 4, 74, C.vermilion, C.vermD)

  // rug
  cv.ellipse(64, 74, 50, 5, C.g1)
  cv.ellipse(64, 74, 44, 3.5, C.g2)

  // table
  cv.rect(30, 52, 70, 3, C.caramelL)
  cv.rect(30, 55, 70, 3, C.caramel)
  cv.rect(63, 58, 4, 15, C.ink2)
  cv.rect(54, 73, 22, 2, C.ink2)

  // table items
  cv.rect(36, 44, 14, 8, C.ink2)
  cv.rect(37, 45, 12, 6, C.ink)
  cv.rect(37, 46, 6, 1, C.sage)
  cv.rect(37, 48, 9, 1, C.cobL)
  cv.rect(34, 52, 18, 1, C.g3)
  cv.rect(60, 48, 12, 4, C.cobalt)
  cv.rect(61, 46, 11, 2, C.white)
  cv.rect(60, 48, 12, 1, C.cobL)
  mug(cv, 78, 47, C.vermilion, C.vermD)
  mug(cv, 86, 47, C.butter, C.butD)

  // chairs
  const chair = (x, flip, color, dark) => {
    const bx = flip ? x + 12 : x
    cv.rect(bx, 42, 3, 24, color)
    cv.rect(flip ? x : x + 1, 60, 15, 3, color)
    cv.rect(flip ? x : x + 1, 62, 15, 1, dark)
    cv.rect(x + 2, 63, 2, 12, C.ink2)
    cv.rect(x + 11, 63, 2, 12, C.ink2)
  }
  chair(8, false, C.ink2, C.ink)
  chair(104, true, C.g4, C.g5)

  return scene('Meeting and study table with a whiteboard and sticky notes', cv)
}

export function facadeSVG() {
  const cv = new Canvas(W, H)
  cv.rect(0, 0, W, H, C.paper)
  cv.dither(0, 10, W, 3, C.g2, C.paper)
  cv.rect(0, 14, 6, 3, C.white)
  cv.rect(2, 12, 10, 3, C.white)
  cv.rect(104, 6, 14, 3, C.white)
  cv.rect(108, 4, 8, 3, C.white)

  // building
  cv.rect(6, 16, 116, 56, C.beige)
  cv.rect(6, 16, 116, 2, C.beige2)
  cv.rect(118, 16, 4, 56, C.beige2)

  // sign
  cv.rect(10, 20, 108, 13, C.ink)
  cv.rect(10, 20, 108, 1, C.ink2)
  const name = '404COFFEENOTFOUND'
  const x0 = Math.round(10 + (108 - textWidth(name)) / 2)
  text(cv, name, x0, 23, C.cream)

  // awning
  for (let x = 6; x < 122; x += 8) {
    const color = ((x - 6) / 8) % 2 === 0 ? C.vermilion : C.white
    cv.rect(x, 36, 8, 8, color)
    cv.rect(x + 1, 44, 6, 1, color)
    cv.rect(x + 2, 45, 4, 1, color)
  }
  cv.rect(6, 35, 116, 1, C.vermD)

  // window
  cv.rect(12, 50, 44, 22, C.ink2)
  cv.rect(14, 52, 40, 18, C.skyL)
  cv.line(18, 69, 28, 53, C.white)
  cv.line(22, 69, 32, 53, C.white)
  cv.rect(14, 62, 40, 8, C.cream)
  cv.rect(14, 62, 40, 1, C.beige3)
  mug(cv, 18, 57, C.cobalt, C.cobD)
  mug(cv, 28, 57, C.butter, C.butD)
  mug(cv, 38, 57, C.sage, C.sageD)
  cv.rect(46, 55, 6, 7, C.g3)
  cv.rect(46, 55, 6, 1, C.white)

  // door
  cv.rect(70, 48, 28, 24, C.ink2)
  cv.rect(72, 50, 24, 22, C.ink2)
  cv.rect(72, 50, 24, 1, C.g5)
  cv.rect(75, 53, 18, 12, C.skyL)
  cv.rect(83, 53, 2, 12, C.ink2)
  cv.rect(75, 67, 18, 5, C.ink)
  cv.rect(92, 62, 2, 4, C.butter)
  cv.rect(79, 55, 10, 5, C.white)
  cv.rect(80, 57, 8, 1, C.vermilion)

  // planters
  plant(cv, 104, 72, C.caramel, C.caramelD)
  plant(cv, 60, 72, C.g3, C.g4)

  // pavement
  cv.rect(0, 72, W, 8, C.g2)
  cv.rect(0, 72, W, 1, C.g3)
  cv.dither(0, 75, W, 1, C.g1, C.g2)
  cv.rect(0, 78, W, 1, C.g3)

  return scene('404COFFEENOTFOUND storefront with a striped awning', cv)
}

export function mapSVG() {
  const cv = new Canvas(W, H)
  cv.rect(0, 0, W, H, C.beige)
  // river
  for (let x = 0; x < W; x++) {
    const y = Math.round(54 + Math.sin(x / 11) * 5 + x * 0.12)
    cv.rect(x, y, 1, 9, C.g3)
    cv.set(x, y, C.g2)
    cv.set(x, y + 9, C.g4)
  }
  // park
  cv.rect(4, 4, 30, 24, C.g2)
  cv.dither(4, 4, 30, 24, C.g2, C.g3)
  ;[
    [10, 10],
    [22, 8],
    [16, 20],
    [28, 18],
  ].forEach(([x, y]) => {
    cv.ellipse(x, y, 4, 4, C.g5)
    cv.ellipse(x - 1, y - 1, 2, 2, C.g4)
  })
  // blocks
  const block = (x, y, w, h) => {
    cv.rect(x, y, w, h, C.white)
    cv.rect(x, y + h - 1, w, 1, C.g2)
    cv.rect(x + w - 1, y, 1, h, C.g2)
  }
  block(40, 6, 22, 14)
  block(68, 6, 20, 14)
  block(94, 6, 26, 14)
  block(40, 28, 22, 14)
  block(94, 28, 26, 14)
  block(8, 34, 26, 12)
  block(8, 70, 30, 8)
  block(44, 70, 20, 8)
  block(70, 70, 24, 8)
  // roads
  cv.rect(0, 22, W, 4, C.g2)
  cv.rect(0, 44, W, 3, C.g2)
  cv.rect(35, 0, 4, 50, C.g2)
  cv.rect(63, 0, 4, 50, C.g2)
  cv.rect(89, 0, 4, 50, C.g2)
  cv.dither(0, 23, W, 1, C.white, C.g2)
  // bridge
  cv.rect(63, 44, 4, 26, C.g2)
  // pin shadow
  cv.ellipse(65, 35, 7, 2, C.beige3)
  // pin
  cv.ellipse(65, 22, 8, 8, C.vermilion)
  cv.rect(61, 26, 8, 4, C.vermilion)
  cv.rect(63, 30, 4, 4, C.vermilion)
  cv.rect(64, 34, 2, 1, C.vermilion)
  cv.ellipse(63, 20, 3, 3, C.vermL)
  cv.rect(57, 24, 16, 2, C.vermD)
  cv.ellipse(65, 22, 4.5, 4.5, C.white)
  mug(cv, 62, 19, C.ink, C.ink2, C.g4)
  return scene('Stylised pixel map of a neighbourhood with a red pin', cv)
}
