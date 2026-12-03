import { LinkButton } from './Button'

/** Closing conversion band used at the end of pages. */
export function CtaBand({
  title,
  text,
  primary = { label: 'Discuss your growth challenges', to: '/contact' },
  secondary = { label: 'Build your media plan', to: '/media-planner' },
}: {
  title: string
  text?: string
  primary?: { label: string; to: string }
  secondary?: { label: string; to: string } | null
}) {
  return (
    <section className="dark-surface on-dark">
      <div className="container-x section grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2 className="text-h2" data-reveal-css>
            {title}
          </h2>
          {text && (
            <p className="mt-6 max-w-2xl text-lead text-cream/72" data-reveal-css>
              {text}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <LinkButton to={primary.to} variant="ember">
            {primary.label}
          </LinkButton>
          {secondary && (
            <LinkButton to={secondary.to} variant="outline-light" arrow={false}>
              {secondary.label}
            </LinkButton>
          )}
        </div>
      </div>
    </section>
  )
}
