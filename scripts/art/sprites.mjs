// 8-bit sprite sheets. Every sheet is one SVG with the frames laid out side by side, so CSS can
// play it with `background-position` and `steps()`: the classic sprite-sheet technique.
// Colours are the logo's tones only.
import { Canvas, toSVG } from './canvas.mjs'

const P = {
  k: '#000000',
  g: '#1F1F1F',
  w: '#FFFFFF',
  h: '#D1D2DE',
  d: '#9FA0B2',
}

function sheet(frames, fw, fh, draw) {
  const strip = new Canvas(fw * frames, fh)
  for (let f = 0; f < frames; f++) {
    const frame = new Canvas(fw, fh)
    draw(frame, f)
    strip.paste(frame, f * fw, 0)
  }
  return toSVG({ width: fw * frames, height: fh, layers: [{ canvas: strip }] })
}

// ---------------------------------------------------------------------------
// The mascot: a little walking coffee mug (20 x 20 per frame)
// ---------------------------------------------------------------------------
const STEAM = [
  [
    [5, 2],
    [8, 0],
  ],
  [
    [6, 1],
    [8, 2],
  ],
  [
    [5, 0],
    [9, 2],
  ],
  [
    [6, 2],
    [9, 0],
  ],
]

function mascot(cv, { legs = 'stand', bob = 0, blink = false, steam = 0 }) {
  const y = bob
  cv.rect(2, 5 + y, 11, 11, P.k) // body
  cv.rect(2, 5 + y, 11, 1, P.g) // rim
  cv.rect(3, 6 + y, 1, 2, P.w) // highlight
  if (blink) {
    cv.rect(5, 10 + y, 2, 1, P.w)
    cv.rect(9, 10 + y, 2, 1, P.w)
  } else {
    cv.rect(5, 9 + y, 2, 2, P.w)
    cv.rect(9, 9 + y, 2, 2, P.w)
  }
  ;[
    [5, 12],
    [6, 13],
    [7, 13],
    [8, 13],
    [9, 12],
  ].forEach(([x, py]) => cv.set(x, py + y, P.h)) // smile
  cv.rect(13, 7 + y, 4, 1, P.k) // handle
  cv.rect(16, 8 + y, 1, 4, P.k)
  cv.rect(13, 12 + y, 4, 1, P.k)

  if (legs === 'stand') {
    cv.rect(4, 14, 2, 5, P.k)
    cv.rect(3, 19, 4, 1, P.k)
    cv.rect(9, 14, 2, 5, P.k)
    cv.rect(9, 19, 4, 1, P.k)
  } else if (legs === 'left') {
    cv.rect(3, 14, 2, 5, P.k)
    cv.rect(2, 19, 4, 1, P.k)
    cv.rect(9, 14, 2, 3, P.k)
    cv.rect(10, 17, 3, 1, P.k)
  } else {
    cv.rect(10, 14, 2, 5, P.k)
    cv.rect(10, 19, 4, 1, P.k)
    cv.rect(4, 14, 2, 3, P.k)
    cv.rect(3, 17, 3, 1, P.k)
  }

  STEAM[steam % 4].forEach(([sx, sy], i) => cv.rect(sx, sy, 2, 2, i === 0 ? P.h : P.d))
}

export const mascotWalk = () =>
  sheet(4, 20, 20, (cv, f) => {
    if (f === 0) mascot(cv, { legs: 'stand', steam: 0 })
    if (f === 1) mascot(cv, { legs: 'left', steam: 1 })
    if (f === 2) mascot(cv, { legs: 'stand', bob: -1, steam: 2 })
    if (f === 3) mascot(cv, { legs: 'right', steam: 3 })
  })

export const mascotIdle = () =>
  sheet(2, 20, 20, (cv, f) => mascot(cv, { legs: 'stand', blink: f === 1, steam: f }))

// ---------------------------------------------------------------------------
// Steam rising from a cup (16 x 24 per frame)
// ---------------------------------------------------------------------------
export const steam = () =>
  sheet(4, 16, 24, (cv, f) => {
    for (let i = 0; i < 3; i++) {
      const phase = (f + i * 1.34) % 4
      const y = Math.round(21 - phase * 5.4)
      const x = 3 + i * 4 + (Math.floor(phase) % 2 === 0 ? 0 : 1)
      const size = phase < 2.5 ? 2 : 3
      cv.rect(x, y, size, size, phase < 1.2 ? P.d : P.h)
    }
  })

// ---------------------------------------------------------------------------
// Twinkling frost for the cold drink (16 x 24 per frame)
// ---------------------------------------------------------------------------
export const frost = () =>
  sheet(4, 16, 24, (cv, f) => {
    ;[
      [3, 6],
      [11, 10],
      [6, 17],
    ].forEach(([cx, cy], i) => {
      const size = [0, 1, 2, 1][(f + i) % 4]
      cv.set(cx, cy, P.g)
      if (size >= 1) {
        cv.set(cx - 1, cy, P.d)
        cv.set(cx + 1, cy, P.d)
        cv.set(cx, cy - 1, P.d)
        cv.set(cx, cy + 1, P.d)
      }
      if (size >= 2) {
        cv.set(cx - 2, cy, P.h)
        cv.set(cx + 2, cy, P.h)
        cv.set(cx, cy - 2, P.h)
        cv.set(cx, cy + 2, P.h)
      }
    })
  })

// ---------------------------------------------------------------------------
// A spinning coffee bean (8 x 8 per frame)
// ---------------------------------------------------------------------------
export const bean = () =>
  sheet(4, 8, 8, (cv, f) => {
    if (f === 0) {
      cv.ellipse(4, 4, 3.4, 4, P.k)
      ;[
        [3, 2],
        [4, 3],
        [4, 4],
        [5, 5],
      ].forEach(([x, y]) => cv.set(x, y, P.w))
    }
    if (f === 1) {
      cv.ellipse(4, 4, 2.4, 4, P.k)
      cv.rect(4, 1, 1, 6, P.w)
    }
    if (f === 2) cv.rect(3, 0, 2, 8, P.k)
    if (f === 3) {
      cv.ellipse(4, 4, 2.4, 4, P.k)
      ;[
        [5, 2],
        [4, 3],
        [4, 4],
        [3, 5],
      ].forEach(([x, y]) => cv.set(x, y, P.w))
    }
  })

// ---------------------------------------------------------------------------
// Pixel bursts: small (16 x 16) for clicks, big (32 x 32) for the order fireworks
// ---------------------------------------------------------------------------
const DIRS = [
  [1, 0],
  [0.7, 0.7],
  [0, 1],
  [-0.7, 0.7],
  [-1, 0],
  [-0.7, -0.7],
  [0, -1],
  [0.7, -0.7],
]

function burst(cv, f, frames, size, dirs, reach) {
  if (f === frames - 1) return // the last frame is empty, so the sprite vanishes
  const c = size / 2
  const r = 2 + (f / (frames - 2)) * reach
  const colour = f < 2 ? P.k : f < 4 ? P.d : P.h
  const dot = f < frames - 3 ? 2 : 1
  dirs.forEach(([dx, dy]) =>
    cv.rect(Math.round(c + dx * r - dot / 2), Math.round(c + dy * r - dot / 2), dot, dot, colour),
  )
}

export const spark = () => sheet(6, 16, 16, (cv, f) => burst(cv, f, 6, 16, DIRS, 6))

const DIRS_12 = Array.from({ length: 12 }, (_, i) => [
  Math.cos((i * Math.PI) / 6),
  Math.sin((i * Math.PI) / 6),
])
export const firework = () =>
  sheet(6, 32, 32, (cv, f) => {
    burst(cv, f, 6, 32, DIRS_12, 12)
    if (f > 0 && f < 5) burst(cv, f - 1, 6, 32, DIRS, 5)
  })
