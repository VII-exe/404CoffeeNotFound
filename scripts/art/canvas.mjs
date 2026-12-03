// Tiny pixel canvas that serialises to compact, crisp SVG.
// Every illustration in the project is drawn with this file, so the grid,
// palette and rendering rules stay identical across the whole brand.

const RAW = {
  ink: '#292929',
  ink2: '#3f3f3f',
  white: '#FFFFFF',
  paper: '#F7F7F5',
  g1: '#EDEDED',
  g2: '#E5E5E5',
  g3: '#BDBDBD',
  g4: '#8E8E8E',
  g5: '#5F5F5F',
  beige: '#F0E8D8',
  beige2: '#E3D8C0',
  beige3: '#CDBF9F',
  brown: '#6F4E37',
  brownD: '#46301F',
  caramel: '#C47A45',
  caramelL: '#E2A870',
  caramelD: '#9A5A2E',
  cream: '#FBF1DE',
  vermilion: '#E5482E',
  vermD: '#B6331C',
  vermL: '#F5806A',
  cobalt: '#2F4FD6',
  cobD: '#1F3499',
  cobL: '#7189F0',
  sage: '#8DB596',
  sageD: '#5C8A68',
  sageL: '#C3DEC9',
  butter: '#F3C34F',
  butD: '#C8992B',
  butL: '#FADF91',
  sky: '#A9C8E8',
  skyL: '#D6E6F6',
  skyD: '#7BA3CC',
}

// The brand is the logo: black, white and a lavender-grey haze. Coloured objects (cups, chairs,
// bags) become the logo's black mug with haze highlights; neutrals keep their shading as haze tones.
function mono(hex) {
  const n = parseInt(hex.slice(1), 16)
  const r = ((n >> 16) & 255) / 255
  const g = ((n >> 8) & 255) / 255
  const b = (n & 255) / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  const s = max === min ? 0 : (max - min) / (1 - Math.abs(2 * l - 1))
  if (s >= 0.28) {
    if (l < 0.46) return '#000000'
    if (l < 0.6) return '#1F1F1F'
    if (l < 0.76) return '#D1D2DE'
    return '#FFFFFF'
  }
  if (l < 0.1) return '#000000'
  if (l < 0.25) return '#1F1F1F'
  if (l < 0.42) return '#6E6F80'
  if (l < 0.6) return '#9FA0B2'
  if (l < 0.82) return '#D1D2DE'
  if (l < 0.93) return '#E3E3E3'
  return '#FFFFFF'
}

export const C = Object.fromEntries(Object.entries(RAW).map(([name, hex]) => [name, mono(hex)]))

export class Canvas {
  constructor(width, height) {
    this.w = width
    this.h = height
    this.px = new Array(width * height).fill(null)
  }

  set(x, y, color) {
    x = Math.round(x)
    y = Math.round(y)
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return
    this.px[y * this.w + x] = color
  }

  get(x, y) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return null
    return this.px[y * this.w + x]
  }

  rect(x, y, w, h, color) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, color)
  }

  // Filled ellipse using pixel centres. color === null erases.
  ellipse(cx, cy, rx, ry, color) {
    const x0 = Math.floor(cx - rx)
    const x1 = Math.ceil(cx + rx)
    const y0 = Math.floor(cy - ry)
    const y1 = Math.ceil(cy + ry)
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const dx = (x + 0.5 - cx) / rx
        const dy = (y + 0.5 - cy) / ry
        if (dx * dx + dy * dy <= 1) this.set(x, y, color)
      }
    }
  }

  // Only paints pixels that are already painted (used for shading).
  ellipseOver(cx, cy, rx, ry, color) {
    const x0 = Math.floor(cx - rx)
    const x1 = Math.ceil(cx + rx)
    const y0 = Math.floor(cy - ry)
    const y1 = Math.ceil(cy + ry)
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const dx = (x + 0.5 - cx) / rx
        const dy = (y + 0.5 - cy) / ry
        if (dx * dx + dy * dy <= 1 && this.get(x, y) !== null) this.set(x, y, color)
      }
    }
  }

  line(x0, y0, x1, y1, color) {
    x0 = Math.round(x0)
    y0 = Math.round(y0)
    x1 = Math.round(x1)
    y1 = Math.round(y1)
    const dx = Math.abs(x1 - x0)
    const dy = Math.abs(y1 - y0)
    const sx = x0 < x1 ? 1 : -1
    const sy = y0 < y1 ? 1 : -1
    let err = dx - dy
    for (;;) {
      this.set(x0, y0, color)
      if (x0 === x1 && y0 === y1) break
      const e2 = 2 * err
      if (e2 > -dy) {
        err -= dy
        x0 += sx
      }
      if (e2 < dx) {
        err += dx
        y0 += sy
      }
    }
  }

  // Checkerboard dither between two colours (b === null leaves gaps).
  dither(x, y, w, h, a, b, phase = 0) {
    for (let j = 0; j < h; j++) {
      for (let i = 0; i < w; i++) {
        const on = (x + i + y + j + phase) % 2 === 0
        const color = on ? a : b
        if (color !== undefined) this.set(x + i, y + j, color)
      }
    }
  }

  // Replace every pixel of colour `from` inside a box with `to`.
  recolor(x, y, w, h, from, to) {
    for (let j = 0; j < h; j++) {
      for (let i = 0; i < w; i++) {
        if (this.get(x + i, y + j) === from) this.set(x + i, y + j, to)
      }
    }
  }

  // ASCII sprite. `map` maps one character to a colour; '.' and ' ' are transparent.
  blit(rows, map, x, y) {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const ch = row[i]
        if (ch === '.' || ch === ' ') continue
        const color = map[ch]
        if (color) this.set(x + i, y + j, color)
      }
    })
  }

  paste(other, x, y) {
    for (let j = 0; j < other.h; j++) {
      for (let i = 0; i < other.w; i++) {
        const color = other.px[j * other.w + i]
        if (color) this.set(x + i, y + j, color)
      }
    }
  }
}

// Greedy rectangle merge: horizontal runs per row, then identical runs
// in consecutive rows are fused into taller rectangles.
function rectsFor(canvas) {
  const byColor = new Map()
  const open = new Map() // key `${color}|${x}|${w}` -> rect still growing
  for (let y = 0; y < canvas.h; y++) {
    const seen = new Set()
    let x = 0
    while (x < canvas.w) {
      const color = canvas.px[y * canvas.w + x]
      if (!color) {
        x++
        continue
      }
      let w = 1
      while (x + w < canvas.w && canvas.px[y * canvas.w + x + w] === color) w++
      const key = `${color}|${x}|${w}`
      seen.add(key)
      const existing = open.get(key)
      if (existing && existing.y + existing.h === y) {
        existing.h++
      } else {
        const rect = { x, y, w, h: 1 }
        open.set(key, rect)
        if (!byColor.has(color)) byColor.set(color, [])
        byColor.get(color).push(rect)
      }
      x += w
    }
    for (const key of [...open.keys()]) if (!seen.has(key)) open.delete(key)
  }
  return byColor
}

function pathFor(rects) {
  return rects.map((r) => `M${r.x} ${r.y}h${r.w}v${r.h}h-${r.w}z`).join('')
}

export function layerMarkup(canvas, attrs = '') {
  const byColor = rectsFor(canvas)
  const paths = [...byColor.entries()]
    .map(([color, rects]) => `<path fill="${color}" d="${pathFor(rects)}"/>`)
    .join('')
  return `<g${attrs ? ' ' + attrs : ''}>${paths}</g>`
}

export function toSVG({ width, height, title, layers, style = '' }) {
  const body = layers.map((layer) => layerMarkup(layer.canvas, layer.attrs ?? '')).join('')
  const titleTag = title ? `<title>${title}</title>` : ''
  const styleTag = style ? `<style>${style}</style>` : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges" role="img">${titleTag}${styleTag}${body}</svg>\n`
}
