import { LoopVideo } from '../motion/LoopVideo'

const FILMS = [
  { name: 'launch', title: 'Product launch', text: 'One line, said big, before anyone can scroll past it.', label: 'Concept ad for headphones with the line Mute the commute' },
  { name: 'beauty', title: 'D2C skincare', text: 'The ingredient list is the pitch, so it gets the whole screen.', label: 'Concept ad for a face serum that lists its seven ingredients' },
  { name: 'quick', title: 'Quick commerce', text: 'Built around one moment. The kettle is on and the milk is gone.', label: 'Concept ad for grocery delivery that follows an order to the door' },
]

export function CampaignFilms() {
  return (
    <section className="section dark-surface on-dark" aria-labelledby="films-title">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="films-title" className="text-h2 lg:col-span-7" data-reveal-css>
            You get eight seconds. Here is how we would use them.
          </h2>
          <p className="text-lead text-cream/75 lg:col-span-4 lg:col-start-9" data-reveal-css>
            Three concept films made for this page. The products are invented. The thinking is what we bring to a real campaign.
          </p>
        </div>
        <ul className="films">
          {FILMS.map((f, i) => (
            <li key={f.name} data-reveal-css style={{ transitionDelay: `${i * 110}ms` }}>
              <div className="film-frame">
                <LoopVideo name={f.name} label={f.label} className="h-full w-full object-cover" />
              </div>
              <h3 className="mt-6 text-h3">{f.title}</h3>
              <p className="mt-2 max-w-sm text-cream/75">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
