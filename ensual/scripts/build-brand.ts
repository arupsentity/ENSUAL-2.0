// Writes the static ENSUAL identity assets to public/brand.
// Run with: node scripts/build-brand.ts (Node 22.18+ strips types natively)
import { writeFileSync, mkdirSync } from 'node:fs'
import { SYMBOL, SYMBOL_BOX, WORDMARK, WORDMARK_BOX, shapeToSvg } from '../src/components/brand/geometry.ts'

const BLACK = '#171512'
const CREAM = '#F3EBDD'
const COFFEE = '#70513D'
const out = 'public/brand'
mkdirSync(out, { recursive: true })

const symbolGroup = (c: string, node: string) => SYMBOL.map((s) => shapeToSvg(s, c, node)).join('')
const wordGroup = (c: string, node: string) => WORDMARK.map((s) => shapeToSvg(s, c, node)).join('')

function horizontal(c: string, node: string, bg?: string) {
  // symbol height 32, wordmark scaled to 0.8 (16 cap height), centred
  const scale = 0.8
  const gap = 14
  const pad = bg ? 24 : 0
  const ww = WORDMARK_BOX.w * scale
  const w = SYMBOL_BOX.w + gap + ww + pad * 2
  const h = SYMBOL_BOX.h + pad * 2
  const wy = pad + (SYMBOL_BOX.h - WORDMARK_BOX.h * scale) / 2
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(1)} ${h}" role="img" aria-label="ENSUAL">${
    bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : ''
  }<g transform="translate(${pad - SYMBOL_BOX.x} ${pad - SYMBOL_BOX.y})">${symbolGroup(c, node)}</g><g transform="translate(${(
    pad + SYMBOL_BOX.w + gap
  ).toFixed(2)} ${wy.toFixed(2)}) scale(${scale})">${wordGroup(c, node)}</g></svg>`
}

function symbol(c: string, node: string, bg?: string, size = 48, radius = 0) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${size}" height="${size}" role="img" aria-label="ENSUAL symbol">${
    bg ? `<rect width="48" height="48" rx="${radius}" fill="${bg}"/>` : ''
  }<g transform="translate(-1.8 0)">${symbolGroup(c, node)}</g></svg>`
}

function wordmark(c: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WORDMARK_BOX.w.toFixed(1)} ${WORDMARK_BOX.h}" role="img" aria-label="ENSUAL">${wordGroup(c, c)}</svg>`
}

const files: Record<string, string> = {
  'ensual-logo-primary.svg': horizontal(BLACK, COFFEE),
  'ensual-logo-mono-black.svg': horizontal(BLACK, BLACK),
  'ensual-logo-mono-white.svg': horizontal('#FFFFFF', '#FFFFFF'),
  'ensual-logo-cream-on-black.svg': horizontal(CREAM, CREAM, BLACK),
  'ensual-logo-black-on-cream.svg': horizontal(BLACK, COFFEE, CREAM),
  'ensual-symbol.svg': symbol(BLACK, COFFEE),
  'ensual-symbol-cream.svg': symbol(CREAM, CREAM),
  'ensual-wordmark.svg': wordmark(BLACK),
  'ensual-social-profile.svg': symbol(CREAM, COFFEE, BLACK, 400),
}
for (const [name, svg] of Object.entries(files)) writeFileSync(`${out}/${name}`, svg)
writeFileSync('public/favicon.svg', symbol(CREAM, CREAM, BLACK, 48, 9))

// Open Graph card 1200 x 630
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="${BLACK}"/><g transform="translate(96 96) scale(2.2)">${horizontal(CREAM, COFFEE).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g><text x="96" y="470" font-family="Helvetica, Arial, sans-serif" font-size="58" fill="${CREAM}" letter-spacing="-1.5">Performance, without the noise.</text><text x="96" y="540" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#918476" letter-spacing="3">PERFORMANCE MARKETING  ·  COMMERCE  ·  AUTOMATION</text></svg>`
writeFileSync(`${out}/og-image.svg`, og)
console.log('Brand assets written:', Object.keys(files).length + 2)
