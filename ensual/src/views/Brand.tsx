import { Logo, Symbol, Wordmark } from '../components/brand/Logo'
import { AnimatedSymbol } from '../components/brand/Preloader'

const FILES = [
  ['Primary horizontal logo', '/brand/ensual-logo-primary.svg'],
  ['Independent symbol', '/brand/ensual-symbol.svg'],
  ['Monochrome logo, black', '/brand/ensual-logo-mono-black.svg'],
  ['Monochrome logo, white', '/brand/ensual-logo-mono-white.svg'],
  ['Cream on black logo', '/brand/ensual-logo-cream-on-black.svg'],
  ['Black on cream logo', '/brand/ensual-logo-black-on-cream.svg'],
  ['Wordmark', '/brand/ensual-wordmark.svg'],
  ['Favicon', '/favicon.svg'],
  ['Social profile mark (SVG)', '/brand/ensual-social-profile.svg'],
  ['Social profile mark (PNG)', '/brand/ensual-social-profile.png'],
  ['Open Graph image (PNG)', '/brand/og-image.png'],
]

const COLOURS = [
  ['Dark chocolate', '#1A120D', 'bg-ink text-cream'],
  ['Coffee', '#70513D', 'bg-coffee text-cream'],
  ['Ember', '#E07A3A', 'bg-ember text-ink'],
  ['Deep ember', '#A3461A', 'bg-ember-deep text-cream'],
  ['Rich cream', '#F5ECDD', 'bg-cream text-ink border border-line'],
  ['Secondary cream', '#EBDEC8', 'bg-cream-2 text-ink'],
  ['Muted text', '#6E5C4D', 'bg-muted text-cream'],
]

export default function Brand() {
  return (
    <div className="pt-32">
      <section className="container-x pb-20">
        <h1 className="max-w-4xl text-h1">
          Three engines, <span className="text-ember-deep">one system.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lead text-ink/70">
          The Ensual symbol is built from three sheared bars that read as an E. Each bar is a performance engine. The middle engine splits into a detached node, the point
          where channels connect. The shear is the brand’s acceleration angle and recurs across the identity. The wordmark echoes it: a split middle stroke in the E and a
          connection node in place of the crossbar in the A.
        </p>
      </section>

      <section className="grid md:grid-cols-2">
        <div className="flex aspect-[4/3] items-center justify-center bg-cream-2 p-12">
          <Logo className="h-14 md:h-20" node="var(--color-coffee)" />
        </div>
        <div className="flex aspect-[4/3] items-center justify-center bg-ink p-12 text-cream">
          <Logo className="h-14 md:h-20" />
        </div>
        <div className="flex aspect-[4/3] items-center justify-center bg-cream p-12">
          <Symbol className="h-40 w-auto" node="var(--color-coffee)" />
        </div>
        <div className="flex aspect-[4/3] items-center justify-center bg-ink-3 p-12 text-cream">
          <AnimatedSymbol className="h-32 w-auto" loop />
        </div>
      </section>

      <section className="container-x grid gap-16 py-24 md:grid-cols-2">
        <div>
          <h2 className="eyebrow mb-6 text-muted">Wordmark construction</h2>
          <Wordmark className="w-full" node="var(--color-coffee)" />
          <p className="mt-6 text-sm text-ink/65">Constant 3.4 unit stems on a 20 unit cap height. Optical spacing set by hand per pair.</p>
        </div>
        <div>
          <h2 className="eyebrow mb-6 text-muted">Small sizes</h2>
          <div className="flex items-end gap-8">
            {[64, 32, 16].map((s) => (
              <div key={s} className="text-center">
                <img src="/favicon.svg" width={s} height={s} alt="" />
                <p className="mt-2 font-mono text-[0.65rem] text-muted">{s}px</p>
              </div>
            ))}
            <div className="text-center">
              <img src="/brand/ensual-social-profile.svg" width={96} height={96} alt="" />
              <p className="mt-2 font-mono text-[0.65rem] text-muted">Profile</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x pb-24">
        <h2 className="eyebrow mb-6 text-muted">Colour</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-6">
          {COLOURS.map(([n, hex, cls]) => (
            <li key={hex} className={`flex aspect-[3/4] flex-col justify-end p-4 ${cls}`}>
              <span className="text-sm font-medium">{n}</span>
              <span className="font-mono text-xs opacity-70">{hex}</span>
            </li>
          ))}
        </ul>
        <h2 className="eyebrow mb-6 mt-16 text-muted">Typography</h2>
        <div className="grid gap-10 border-t border-line pt-8 md:grid-cols-2">
          <div>
            <p className="font-heading text-5xl">Bagnard</p>
            <p className="mt-2 text-sm text-ink/60">Headings. A serif with character, used at display sizes. SIL Open Font License.</p>
          </div>
          <div>
            <p className="text-5xl">Cooper Hewitt</p>
            <p className="mt-2 text-sm text-ink/60">Body copy and interface text, Book and Medium weights. SIL Open Font License.</p>
          </div>
        </div>
        <h2 className="eyebrow mb-6 mt-16 text-muted">Files</h2>
        <ul className="divide-y divide-line border-y border-line">
          {FILES.map(([n, f]) => (
            <li key={f} className="flex items-center justify-between py-3 text-sm">
              <span>{n}</span>
              <a href={f} download className="link-underline font-mono text-xs text-coffee">
                {f}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
