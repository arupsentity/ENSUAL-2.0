import { LinkButton } from '../components/ui/Button'
import { Symbol } from '../components/brand/Logo'

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col justify-center pb-20 pt-36">
      <Symbol className="h-12 w-auto self-start" node="var(--color-coffee)" />
      <p className="eyebrow mt-12 text-muted">Error 404</p>
      <h1 className="mt-4 max-w-3xl text-h1 font-medium">
        This page is not performing. <span className="serif-accent text-coffee">It does not exist.</span>
      </h1>
      <div className="mt-12 flex flex-wrap gap-3">
        <LinkButton to="/">Return home</LinkButton>
        <LinkButton to="/services" variant="outline" arrow={false}>
          View services
        </LinkButton>
      </div>
    </section>
  )
}
