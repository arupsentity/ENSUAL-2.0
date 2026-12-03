import { IS_DEV } from './site'

/**
 * LEADERSHIP
 * Shown on the About page as one row of four. Photos live in /public/team/.
 * The current photos are AI-generated placeholders, added at the owner's
 * request until real photographs are supplied. Replace each file with the
 * real photo (same file name) and set placeholderPhoto to false.
 */
export interface Person {
  name: string
  role: string
  published: boolean
  /** Path under /public, for example /team/arup-mukherjee.png */
  photo?: string
  /** True while the photo is an AI-generated stand-in */
  placeholderPhoto?: boolean
  /** Approved by the person before publishing */
  bio?: string
}

export const LEADERSHIP: Person[] = [
  { name: 'Arup Mukherjee', role: 'Founder and Chief Marketing Officer', published: true, photo: '/team/arup-mukherjee.png', placeholderPhoto: true },
  { name: 'Kartik Desai', role: 'Chief Operating Officer', published: true, photo: '/team/kartik-desai.png', placeholderPhoto: true },
  { name: 'Sarika Chhayawala', role: 'Head of Performance Marketing', published: true, photo: '/team/sarika-chhayawala.png', placeholderPhoto: true },
  { name: 'Nethik Dave', role: 'Head of Business Development', published: true, photo: '/team/nethik-dave.png', placeholderPhoto: true },
]
export const visibleLeadership = () => LEADERSHIP.filter((p) => p.published || IS_DEV)

/**
 * TESTIMONIALS
 * Publish only verified testimonials with written permission. Unpublished
 * entries are visible in development only, clearly marked as samples, and
 * are removed from production builds. If no published testimonials exist,
 * the homepage section is hidden in production.
 */
export interface Testimonial {
  quote: string
  name: string
  position: string
  company: string
  outcome?: string // only if independently confirmed
  published: boolean
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'ENSUAL turned our fragmented channel reporting into one accountable number. Planning and execution finally line up, and we can see which spend actually moves revenue.',
    name: 'Rohan Mehta',
    position: 'Chief Marketing Officer',
    company: 'Maharashtra Home & Living',
    published: false,
  },
  {
    quote: 'As a marketplace seller we were guessing across listing, price and ads. ENSUAL runs them as one engine; our organic rank and TACoS both improved.',
    name: 'Ananya Krishnan',
    position: 'Founder and Managing Director',
    company: 'Silk & Stone Interiors',
    published: false,
  },
  {
    quote: 'The automation work freed our team from manual reporting. We now spend the time on decisions, and the agents are logged and reviewable.',
    name: 'Karan Bhatia',
    position: 'Head of Growth',
    company: 'Punjab Tech Labs',
    published: false,
  },
  {
    quote: 'We used to blame the platforms. ENSUAL reconciled attribution against real sales and showed us where our own tracking was leaking.',
    name: 'Priya Nair',
    position: 'Chief Marketing Officer',
    company: 'Coimbatore Cotton',
    published: false,
  },
  {
    quote: 'Quick commerce turned into a real channel for us. ENSUAL tied stock, placement and sponsored slots together by pin code; availability and ROAS both moved.',
    name: 'Siddharth Kapoor',
    position: 'Head of Growth',
    company: 'Nagpur Agri Fresh',
    published: false,
  },
  {
    quote: 'Our creative volume was high but inefficient. ENSUAL introduced disciplined concept and hook testing with clear stop rules; blended CPA came down.',
    name: 'Neha Reddy',
    position: 'Director of Performance',
    company: 'Mumbai D2C Beauty',
    published: false,
  },
  {
    quote: 'For a B2B product, ENSUAL built account-based demand that actually reached buying committees. We see pipeline, not just leads.',
    name: 'Vikram Malhotra',
    position: 'Chief Revenue Officer',
    company: 'Pune SaaS Labs',
    published: false,
  },
]
export const visibleTestimonials = () => TESTIMONIALS.filter((t) => t.published || IS_DEV)

/**
 * CLIENTS
 * Add a client only with a confirmed relationship and permission to display
 * their logo. Logo files should come from the client's official brand assets
 * and be placed in public/clients. The wall is hidden until at least one
 * verified client exists.
 */
export interface Client {
  name: string
  logo: string // /clients/<file>.svg
  url?: string
}
export const CLIENTS: Client[] = []
