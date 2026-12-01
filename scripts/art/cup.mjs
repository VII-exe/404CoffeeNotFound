import { C, Canvas } from './canvas.mjs'

/**
 * Draws a three-quarter-view cup: elliptical rim, straight body with a
 * rounded base, optional handle and saucer. All numbers are pixels.
 */
export function drawCup(cv, o) {
  const { x, top, w, h, ry = 4, body, liquid, handle, saucer, baseCurve = 4 } = o
  const cx = x + w / 2
  const rimCy = top + ry
  const bottom = top + h
  const curveCy = bottom - baseCurve

  if (saucer) {
    const sy = bottom - saucer.lift
    cv.ellipse(cx, sy + 1, w / 2 + saucer.extra, saucer.ry, saucer.dark)
    cv.ellipse(cx, sy, w / 2 + saucer.extra, saucer.ry, saucer.base)
    cv.ellipse(cx, sy - 0.5, w / 2 + saucer.extra - 3, Math.max(1, saucer.ry - 1.5), saucer.light)
  }

  if (handle) {
    const hcx = x + w + handle.dx
    const hcy = rimCy + handle.dy
    cv.ellipse(hcx, hcy, handle.rx, handle.ry, handle.color)
    cv.ellipse(hcx - 0.5, hcy, handle.rx - handle.thick, handle.ry - handle.thick, null)
    for (let j = -handle.ry - 1; j <= handle.ry + 1; j++) {
      for (let i = -handle.rx - 1; i <= handle.rx + 1; i++) {
        const px = Math.round(hcx + i - 0.5)
        const py = Math.round(hcy + j - 0.5)
        if (cv.get(px, py) === handle.color && i > 0 && j > 0) cv.set(px, py, handle.dark)
      }
    }
  }

  // body
  cv.rect(x, rimCy, w, curveCy - rimCy, body.base)
  cv.ellipse(cx, curveCy, w / 2, baseCurve, body.base)

  // shading bands (only on painted pixels)
  const lightBand = w < 30 ? 2 : 3
  const darkBand = w < 30 ? 3 : 4
  for (let y = rimCy + 1; y < bottom; y++) {
    for (let i = 2; i < 2 + lightBand; i++) {
      if (cv.get(x + i, y) === body.base) cv.set(x + i, y, body.light)
    }
    for (let i = 0; i < darkBand; i++) {
      const px = x + w - 1 - i
      if (cv.get(px, y) === body.base) cv.set(px, y, body.dark)
    }
  }

  // rim and opening
  cv.ellipse(cx, rimCy, w / 2, ry, body.rim)
  const openRx = w / 2 - 2
  const openRy = Math.max(1.5, ry - 1.5)
  cv.ellipse(cx, rimCy + 0.5, openRx, openRy, liquid.edge)
  cv.ellipse(cx + 0.5, rimCy + 0.5, openRx - 2, Math.max(1, openRy - 1), liquid.base)
  if (liquid.shine) {
    cv.set(cx - openRx + 3, rimCy, liquid.shine)
    cv.set(cx - openRx + 4, rimCy, liquid.shine)
  }
}

export function drawHeart(cv, cx, cy, color) {
  const rows = ['.##.##.', '#######', '.#####.', '..###..', '...#...']
  cv.blit(rows, { '#': color }, Math.round(cx - 3), Math.round(cy - 2))
}

export function drawLeaf(cv, cx, cy, color) {
  const rows = ['...#...', '..###..', '.#####.', '..###..', '...#...']
  cv.blit(rows, { '#': color }, Math.round(cx - 3), Math.round(cy - 2))
}

export function steamLayer(width, height, columns, topY, length) {
  const cv = new Canvas(width, height)
  columns.forEach(({ x, phase }) => {
    for (let i = 0; i < length; i++) {
      const wobble = Math.round(Math.sin(i * 0.5 + phase) * 1.5)
      const y = topY + i
      // fade the wisp out toward the top with a dither
      const fade = i < 3 && i % 2 === 0
      if (fade) continue
      const color = i > length - 4 ? C.g2 : C.g3
      cv.set(x + wobble, y, color)
      cv.set(x + wobble + 1, y, color)
    }
  })
  return cv
}
