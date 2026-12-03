import { CtaBand } from './Cta'

/** Closing call to action, kept under its previous name for existing pages. */
export function FinalCta({
  title = 'Tell us where growth is stuck.',
  text = 'Share what you are seeing. We will review your current setup and come back with a plain view of the biggest opportunity.',
}: {
  title?: string
  accent?: string
  text?: string
  cta?: string
}) {
  return <CtaBand title={title} text={text} />
}
