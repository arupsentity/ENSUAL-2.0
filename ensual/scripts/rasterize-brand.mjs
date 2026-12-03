// Rasterises the brand SVGs into PNGs (OG image, social profile, apple touch icon).
// Uses the WASM build of resvg so no native binaries are required.
// Text in og-image.svg needs a font file: set BRAND_FONT to a .ttf path, otherwise
// a common system font location is tried.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { initWasm, Resvg } from '@resvg/resvg-wasm'

const require = createRequire(import.meta.url)
await initWasm(readFileSync(require.resolve('@resvg/resvg-wasm/index_bg.wasm')))

const candidates = [process.env.BRAND_FONT, 'C:/Windows/Fonts/arial.ttf', '/System/Library/Fonts/Supplemental/Arial.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'].filter(Boolean)
const fontPath = candidates.find((p) => existsSync(p))
const fontBuffers = fontPath ? [readFileSync(fontPath)] : []
if (!fontPath) console.warn('No font found; text in og-image will not render. Set BRAND_FONT.')

const jobs = [
  ['public/brand/og-image.svg', 'public/brand/og-image.png', 1200],
  ['public/brand/ensual-social-profile.svg', 'public/brand/ensual-social-profile.png', 800],
  ['public/favicon.svg', 'public/apple-touch-icon.png', 180],
]
for (const [src, out, width] of jobs) {
  const svg = readFileSync(src, 'utf8')
  const r = new Resvg(svg, { fitTo: { mode: 'width', value: width }, font: { fontBuffers, defaultFontFamily: 'Arial', loadSystemFonts: false } })
  writeFileSync(out, r.render().asPng())
  console.log('wrote', out)
}
