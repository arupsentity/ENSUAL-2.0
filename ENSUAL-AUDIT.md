# Ensual.in: Stage 1 audit and preservation checklist

Audited 3 December 2026. Sources: the live site (https://ensual.in), GitHub `arupm2016/Ensual` (`main` @ `823c5fd`, plus 13 branches), and the local copy in `Downloads\Ensual\repo` (it was behind `main` at `a2cf27f`, and nothing was edited there).

## 1. What is actually running

| Item | Finding |
| --- | --- |
| Source of truth | GitHub `main` @ `823c5fd`. It matches the live site (Poppins/Roboto, llms.txt, robots with GPTBot). The local Downloads copy is older. |
| Frontend | React 19, TypeScript, Vite 6, React Router 7 (client-side SPA), Tailwind 4, GSAP, Motion, Lucide, Zod, libphonenumber-js, jsPDF (lazy), simple-icons |
| Backend | No database and no authentication. Two serverless handlers, `server/contact.ts` and `server/plan.ts`, are wrapped for **Vercel** in `api/*.ts`. Email goes through Resend or SMTP (Hostinger SMTP is configured in `.env.example`). |
| Hosting | **Hostinger static hosting** (`platform: hostinger`, `server: hcdn`). It is not Vercel, so `vercel.json` is ignored. |
| Analytics / tracking | None installed: no GA4, GTM, Meta Pixel or Clarity. |
| Rendering | Client-side only. Every page ships an empty `<div id="root">`, and titles, meta and JSON-LD are injected by JS (`src/lib/seo.ts`). |

## 2. Critical production defects found

1. **The contact form and Media Planner submission are broken in production.** `POST https://ensual.in/api/contact` and `POST /api/plan` both return **404**. The handlers only exist as Vercel functions, and Hostinger static hosting cannot run them. Every enquiry since launch has probably failed, and the form shows an error.
2. **Deep links 404.** `/careers` and `/insights` return 404 from the server. Hostinger has no SPA fallback (no `.htaccess` rewrite), so a refresh or a shared link to any inner route can fail.
3. **Canonical, OG and sitemap point at the wrong domain.** The canonical is `https://ensual.com/` and `llms.txt` says "ENSUAL website: https://ensual.com", but the site is `ensual.in`. This tells Google the pages belong to another domain.
4. **No server-rendered HTML.** Crawlers that do not run JS (most AI crawlers) see an empty page with only the `<noscript>` line.
5. **`blog.ensual.in` does not exist in DNS yet.** A Blog nav link would lead to a dead page until the WordPress install is live.
6. **The `noscript` text and the `og:image` use `hi@ensual.com` / `ensual.com`.**
7. **Unverified partner badges are live.** "Google Partner PREMIER 2025", "Meta Business Partner" and "Microsoft Advertising PARTNER 2024" are shown "as supplied". They need proof, or they should come down.
8. **Real-brand "case studies" (The Laughing Cow, Kinder Joy, Eva) are live as "fictional concept profiles".** Using real brand names in fictional profiles is a trademark and credibility risk. The brief wants these replaced with sourced Independent Growth Analyses.
9. **Placeholder social URLs** (`linkedin.com/company/ensual` and others) are shown by default, and they may belong to someone else.

## 3. Preservation checklist

### Routes (keep the same URLs)
- `/` `/about` `/services` `/services/:slug` `/case-studies` `/case-studies/:slug` `/media-planner` `/contact` `/careers` `/privacy` `/terms` `/cookies` `/brand` (returns 301 on live) and `*` (404)
- `/insights` and `/insights/:slug` are in the sitemap generator but **not routed** on main. Decide whether to redirect them to `blog.ensual.in` or drop them from the sitemap.

### Services (11, which must not be renamed or removed)
Performance Marketing, Marketplace Management, Quick Commerce, Google Ads, Meta Ads, LinkedIn Ads, X Ads, Reddit Ads, Retail Media, Website Development, AI Automation (slugs: `performance-marketing`, `marketplace-management`, `quick-commerce`, `google-ads`, `meta-ads`, `linkedin-ads`, `x-ads`, `reddit-ads`, `retail-media`, `website-development`, `ai-automation`). The live homepage also presents "Creative and conversion".

### Smart Media Planner
- Engine: `src/lib/planner.ts` (`buildPlan`, `funnelFrom`, `effectiveAssumptions`, currency/FX, scenarios, overlap, `planToCsv`, `planSummary`) and `src/lib/benchmarks.ts` (illustrative, editable assumptions)
- UI: a 7-step guided flow in `src/pages/MediaPlanner.tsx` plus `components/planner/*` (Steps, Assumptions, Charts, Dashboard, SubmitPlan)
- PDF: `components/planner/exportPdf.ts` (jsPDF, client-side)
- Lead capture: `SubmitPlan` posts to `/api/plan`, which emails a summary and a CSV to connect@ensual.in. **This is currently a 404 in production.**
- There is no database, so no stored data can be lost.

### Forms and protection
- Contact form, with fields: name, email, phone, company, website, industry, service, investment, geography, brief
- Shared Zod schemas in `src/lib/validation.ts`, used by both client and server
- Server protections: IP rate limit (in-memory), honeypot, minimum fill time, MX check, idempotency/duplicate check, HTML escaping. **There is no CAPTCHA or Turnstile.**

### Brand assets (use these as-is, do not recreate)
`public/brand/*` (primary, symbol, mono, wordmark, social, OG), `public/favicon.svg`, `public/apple-touch-icon.png`. The logo geometry source is `src/components/brand/geometry.ts`.

### Content governance already in code (keep it)
- `people.ts`: only `verified: true` people render in production. Arup Mukherjee is the only verified person.
- Testimonials: 7 sample entries, all `published: false`, so none render in production.
- `CLIENTS` is empty, so there is no client logo wall.

### Contact facts
connect@ensual.in, +91 87349 84192, founded 2019 (per `site.ts`)

## 4. Prior redesign attempts on GitHub (unmerged)

| Branch | Commits ahead of main |
| --- | --- |
| design/ensual-partners-case-studies-speed | 88 |
| design/ensual-quality-standard | 31 |
| design/ensual-growth-experience-2050 | 22 |
| security/dependency-remediation-dec-2026 | 11 |
| security/full-dependency-remediation-dec-2026 | 7 |
| redesign/ensual-portale-experience | 5 |
| security/esbuild-0281-remediation | 4 |
| design/ensual-editorial-chocolate-cream | 3 |
| design/ensual-capability-expansion | 1 |

None of them uses Bagnard or Cooper Hewitt, and none adds Turnstile. Starting another parallel redesign would add a tenth divergent branch, so the base needs to be decided first.

## 5. Architecture recommendation

Because the site is on Hostinger, the fix for defects 1 to 4 depends on which Hostinger plan it is:

- **Option A: Hostinger Node.js web app (Business or Cloud plans).** Migrate to **Next.js (App Router)** with SSR/SSG, and run `/api/contact` and `/api/plan` as Route Handlers on the same server. This gives the best SEO/AEO and the forms work. It is the larger migration, but the components, data files and planner engine carry over.
- **Option B: static hosting only.** Stay on Vite, add build-time **prerendering** of every route to real HTML, add an `.htaccess` SPA fallback, and move the two handlers to a small PHP endpoint on Hostinger (PHP mail via Hostinger SMTP) or to Cloudflare Workers. This works within the current plan.

Both options add Cloudflare Turnstile (verified server-side), fix the canonical domain, rewrite robots.txt and llms.txt, and leave secrets on the server.

## 6. Decisions confirmed (3 Dec 2026)

- Hosting: a Hostinger plan with Node.js, so **Option A (Next.js App Router)** is chosen.
- Base: `main`. Cherry-pick the security dependency fixes.
- Fonts: download the official OFL files for Bagnard and Cooper Hewitt.
- Team: Sarika Chhayawala, Kartik Desai and Nethik Dave are real. They stay unpublished until real photos and approved bios arrive. No AI portraits.

## 7. Still open

1. Hostinger plan: does it support Node.js apps? (This decides Option A or B.)
2. Base: start from `main`, or from one of the design branches?
3. Fonts: Bagnard and Cooper Hewitt are both SIL OFL. Approve downloading the official files from their source repositories into `public/fonts/`.
4. Partner badges (Google Premier, Meta, Microsoft): provide proof, or remove them.
5. Team profiles (Sarika Chhayawala, Kartik Desai, Nethik Dave): are these real people? AI portraits of real employees should not be used. Real photos are needed, or the profiles stay unpublished.
6. Turnstile site and secret keys (free Cloudflare account) and SMTP password, to be set by the owner in the hosting env and never shared in chat.
7. Real social profile URLs.
8. Case studies: approve replacing the current fictional and real-brand concept profiles with sourced Independent Growth Analyses. This is research-heavy and should run as its own workstream.
