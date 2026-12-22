# Ensual website

A Top 1% Growth Agency. Commercial Growth with Right Performance.

The site is a Next.js app with server-rendered pages, the Smart Media Planner, and server-side enquiry and plan delivery protected by Cloudflare Turnstile.

## Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript.
- **Styling:** Tailwind CSS 4, using tokens in `src/styles/global.css`.
- **Fonts:** Bagnard for headings and Cooper Hewitt for body text. Both are self-hosted under the SIL Open Font License; see `src/fonts/`.
- **Motion and icons:** Motion for the menu, planner and the scroll-drawn spend chart, and Lucide icons. Tickers and scroll reveals are CSS-only. `src/components/motion/` holds the rest: `CoinTrail` (the rupee that travels between `[data-coin]` stops on the homepage), `MarkField` (pieces of the Ensual mark that build the pictures in `formations.ts`), `StackCards` and `PageWipe`. `home/RateBoard` is the split-flap board. All of it stops for reduced motion.
- **Films:** `public/media/`, original concept ads rendered from `scripts/films/films.html` with `scripts/films/render.mjs`. Product photos are Unsplash (Unsplash License).
- **Live data:** `src/lib/live.ts` reads the newest articles from the blog (WordPress REST API, cached 30 minutes) and daily exchange rates (open.er-api.com, cached 6 hours). If either is down, that part is hidden. Keep the "Rates By Exchange Rate API" link, which the free rates require.
- **Platform marks:** Simple Icons (CC0).
- **Validation:** Zod and libphonenumber-js, shared by the browser and the server.
- **PDF:** jsPDF, used to generate the planner PDF in the browser.
- **Email:** nodemailer or Resend.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: email and Turnstile keys
npm run dev                  # http://localhost:3000
npm run build                # production build (webpack)
npm start                    # serve the production build
npm test                     # planner calculation tests
npm run typecheck
```

Without email settings, `/api/contact` and `/api/plan` return 503 and the form shows an honest error with direct contact details. It never shows a false success. Local development may run without Turnstile keys, but production form submissions fail closed until both `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` are configured. Set both in Hostinger's Node.js app environment before deploying.

## Environment variables

See `.env.example`.

- `NEXT_PUBLIC_*` values are built into browser code. Only public values go there.
- `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY` and `SMTP_*` are read only in `server/`. Those modules import `server-only`, so they can never be bundled for the browser.

## Deploy on Hostinger (Node.js hosting)

Deploy only with the owner's approval.

1. In hPanel, open **Websites → Node.js** and create an app on Node 22 pointing to this repository, or upload the project.
2. Set the build command to `npm ci && npm run build` and the start command to `npm start`. Hostinger provides `PORT`, and `next start` reads it.
3. Add the environment variables from `.env.example` in the app's environment panel.
4. Map the existing domain to the Node app only when ready to switch over. The old site was a static `dist/` build, so keep it until the new one is verified.

### Old URLs

- `/insights` and `/insights/*` permanently redirect (308) to `https://blog.ensual.in/`.
- The retired concept case studies (`/case-studies/the-laughing-cow`, `/kinder-joy`, `/eva`) permanently redirect to `/case-studies`.
- All other routes keep their URLs. Redirects are set in `next.config.ts`.

## Where things live

| Area | Path |
| --- | --- |
| Routes, metadata, JSON-LD | `src/app/**` (`page.tsx` files are thin wrappers) |
| Page bodies | `src/views/` |
| Components | `src/components/` (`home/`, `layout/`, `planner/`, `services/`, `ui/`, `brand/`) |
| Content | `src/data/` (`site.ts`, `services.ts`, `serviceContent.ts`, `home.ts`, `analyses.ts`, `people.ts`, `platforms.ts`) |
| Planner engine | `src/lib/planner.ts`, with assumptions in `src/lib/benchmarks.ts` |
| SEO helpers | `src/lib/seo.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/llms.txt/route.ts` |
| Server handlers | `server/` (validation, rate limits, Turnstile and email), exposed by `src/app/api/*/route.ts` |
| Security headers and CSP | `next.config.ts` |
| Brand assets | `public/brand/`, regenerated with `npm run brand` from `src/components/brand/geometry.ts` |

## Content governance

- **Leadership:** only people with `published: true` in `src/data/people.ts` appear in production. A profile is published once the person supplies a real photograph (in `public/team/`) and approves their bio. No AI-generated portraits.
- **Founder photo:** place `public/team/arup-mukherjee.jpg` to replace the monogram.
- **Testimonials:** only `published: true` entries render. With none published, the section is hidden.
- **Client logos:** `CLIENTS` stays empty until a relationship is confirmed and permission to show the logo is given.
- **Case studies:** these are independent growth analyses of public brands, built from cited public sources. They are not client work, and every page says so. KPIs carry their source and period. Scenario figures are labelled illustrative.
- **Media Planner:** assumptions are illustrative and editable. They are not verified benchmarks.
- **Platform logos:** where Simple Icons has a mark, it is used in the brand's own colours. Brands without one show their name until an official file is added to `public/platforms/<id>.svg` (see the README there). Do not recolour or redraw official marks.
- **Copy rules:** no em dashes, no semicolons in prose, no emojis and no guarantees of results.
- **Legal pages:** these are templates and need review by counsel.
