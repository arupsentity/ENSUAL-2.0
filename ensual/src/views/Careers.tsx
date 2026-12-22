import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { MarkField } from '../components/motion/MarkField'
import { LinkButton } from '../components/ui/Button'
import { SITE } from '../data/site'

const TRAITS = [
  ['Commercial curiosity', 'You want to know how the business makes money, not only how the campaign performed.'],
  ['Platform depth', 'You understand how auctions, algorithms and marketplaces actually behave.'],
  ['Clear writing', 'You can explain a complex result in three sentences a founder will act on.'],
  ['Builder instinct', 'You automate the work you do twice.'],
]

export default function Careers() {
  return (
    <>
      <PageHero
        title="Do the best work of your career, measured properly."
        accent="measured properly."
        shapes={['person', 'network', 'logo']}
        intro="We hire people who care about outcomes and enjoy the discipline it takes to reach them. Open roles are published here when available."
      />
      <section className="container-x section grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="text-h2">How we work</h2>
          <p className="mt-5 text-muted">Small senior teams, direct access to clients and a shared view of the commercial numbers behind every account.</p>
          <MarkField shapes={['network', 'magnify', 'loop']} tone="light" className="field-block mt-8" />
        </div>
        <Reveal className="md:col-span-7 md:col-start-6">
          <p className="eyebrow text-muted" data-reveal>
            What we look for
          </p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {TRAITS.map(([t, d]) => (
              <li key={t} data-reveal className="py-6">
                <p className="text-xl font-medium tracking-[-0.02em]">{t}</p>
                <p className="mt-1 text-ink/65">{d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 border border-line p-8" data-reveal>
            <p className="text-lg">There are no open roles listed right now.</p>
            <p className="mt-2 text-ink/65">We are always glad to hear from exceptional people. Send a short note and your work to {SITE.email}.</p>
            <LinkButton to={`mailto:${SITE.email}?subject=Careers%20at%20Ensual`} className="mt-6">
              Introduce yourself
            </LinkButton>
          </div>
        </Reveal>
      </section>
    </>
  )
}
