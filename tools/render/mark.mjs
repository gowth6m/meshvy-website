// The OpenConvoy mark, from one set of numbers.
//
// An off-white O linked with a cobalt C. The O passes over the C at the top
// and, where it would pass under it at the bottom, breaks into a convoy of
// dots. Run `node tools/render/mark.mjs <outdir>` to write every SVG variant;
// the app's BrandMark.swift and the site's mark.tsx use the same numbers.
import fs from "node:fs"
import path from "node:path"

export const G = {
  stroke: 3.4,
  r: 8.5,
  o: [18, 24], // O centre
  c: [28, 24], // C centre
  oArc: [225, 504], // degrees, 0 = top, clockwise
  cArc: [140, 400],
  weave: [20, 55], // where the O crosses over the C
  trail: { from: 225, dir: -1, sizes: [1.35, 1.05, 0.8], gap: 0.6 },
}

export const COLORS = {
  charcoal: "#262624",
  ink: "#1F1E1D",
  offWhite: "#ECEAE3",
  paper: "#FAF9F5",
  cobalt: "#5B7CFA",
  cobaltDeep: "#3D5FE0",
}

const f = (n) => +n.toFixed(3)
export const pt = ([cx, cy], r, deg) => {
  const t = ((deg - 90) * Math.PI) / 180
  return [cx + r * Math.cos(t), cy + r * Math.sin(t)]
}
export const arcD = (c, r, a0, a1) => {
  const [x0, y0] = pt(c, r, a0)
  const [x1, y1] = pt(c, r, a1)
  return `M${f(x0)} ${f(y0)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}`
}
export const trailDots = () => {
  const { from, dir, sizes, gap } = G.trail
  let d = G.stroke / 2
  return sizes.map((s) => {
    d += gap + s
    const [x, y] = pt(G.o, G.r, from + (dir * d * 180) / Math.PI / G.r)
    d += s
    return [f(x), f(y), s]
  })
}

// The mark's own box, padded by half a stroke.
export const box = (() => {
  const h = G.stroke / 2
  return { x: G.o[0] - G.r - h, y: G.o[1] - G.r - h, w: G.c[0] + G.r + h - (G.o[0] - G.r - h), h: 2 * G.r + G.stroke }
})()

let n = 0
export function markSVG({ o, c, viewBox, extra = "", tile }) {
  const id = `oc-weave-${n++}`
  const W = G.stroke
  const dots = trailDots().map(([x, y, s]) => `<circle cx="${x}" cy="${y}" r="${s}" fill="${o}"/>`).join("")
  const body =
    `<mask id="${id}" maskUnits="userSpaceOnUse" x="-10" y="-10" width="70" height="70"><rect x="-10" y="-10" width="70" height="70" fill="#fff"/>` +
    `<path d="${arcD(G.o, G.r, ...G.weave)}" stroke="#000" stroke-width="${W + 2.4}" stroke-linecap="round" fill="none"/></mask>` +
    `<path d="${arcD(G.o, G.r, ...G.oArc)}" stroke="${o}" stroke-width="${W}" stroke-linecap="round" fill="none"/>` +
    dots +
    `<path d="${arcD(G.c, G.r, ...G.cArc)}" stroke="${c}" stroke-width="${W}" stroke-linecap="round" fill="none" mask="url(#${id})"/>`
  if (tile) {
    // Centre the mark in a 48-unit tile at the given scale.
    const s = tile.scale
    const tx = 24 - (box.x + box.w / 2) * s
    const ty = 24 - (box.y + box.h / 2) * s
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 48 48"><rect width="48" height="48" rx="11" fill="${tile.bg}"/><g transform="translate(${f(tx)} ${f(ty)}) scale(${s})">${body}</g></svg>`
  }
  const vb = viewBox ?? `${f(box.x)} ${f(box.y)} ${f(box.w)} ${f(box.h)}`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${f(box.w * 20)}" height="${f(box.h * 20)}" viewBox="${vb}">${extra}${body}</svg>`
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const out = process.argv[2] ?? "."
  fs.mkdirSync(out, { recursive: true })
  const C = COLORS
  const files = {
    "mark-on-dark.svg": markSVG({ o: C.offWhite, c: C.cobalt }),
    "mark.svg": markSVG({ o: C.ink, c: C.cobaltDeep }),
    "mark-mono.svg": markSVG({ o: C.ink, c: C.ink }),
    "app-icon.svg": markSVG({ o: C.offWhite, c: C.cobalt, tile: { bg: C.charcoal, scale: 1.0 } }),
    "app-icon-cobalt.svg": markSVG({ o: C.offWhite, c: C.charcoal, tile: { bg: C.cobalt, scale: 1.0 } }),
  }
  for (const [name, svg] of Object.entries(files)) fs.writeFileSync(path.join(out, name), svg + "\n")
  console.log(`box ${JSON.stringify(box)}\ndots ${JSON.stringify(trailDots())}`)
}
