# Ensual redesign: Stage 7 review

- **Branch:** `redesign/nextjs`, cut from `main` at 823c5fd.
- **Status:** all changes are staged but not committed, because this machine has no git identity set.
- **Not pushed, not deployed.** No changes were made to DNS, the domain, email or hosting.

## What changed

**Platform**
- Moved from the Vite single-page app and Vercel functions to Next.js 16 (App Router) for Hostinger Node.js hosting.
- Pages are server-rendered. `/api/contact` and `/api/plan` are now route handlers.

**Design**
- Dark chocolate (#1A120D) and rich cream (#F5ECDD), with an ember accent. Accent text on cream uses #A3461A (5.2:1 contrast).
- Bagnard for headings and Cooper Hewitt for body text. Both are self-hosted under the SIL Open Font License.
- The existing logo is unchanged.

**Homepage**
- Hero: "Your ad spend is up. Is your revenue?", followed by the positioning line "A Top 1% Growth Agency. Commercial Growth with Right Performance."
- An interactive explorer covering 7 business problems. Each one runs symptom, why it happens, what it costs, what changes, how Ensual helps, then the engagement steps.
- Further sections: who we help, 11 services grouped by pillar, platforms, the planner, featured analyses, about and the founder, FAQ, and a closing call to action.

**Services**
- Every one of the 11 service pages now has: the business problem, who it is for, what is included, an interactive module, method, what we measure, expected outcomes (with a no-guarantee note), platforms, FAQs, and related services.
- No services were added, removed or renamed.

**Case studies**
- Six "Independent Growth Analysis" pages: Mamaearth, Nykaa, boAt, Lenskart, talabat and LuLu.
- Every KPI is sourced, and every page says the brand is not an Ensual client.

**About**
- A founder section for Arup Mukherjee. It shows a monogram until a real photo is supplied.
- The three team profiles stay unpublished until real photos and approved bios arrive.

**Smart Media Planner**
- Contact details are captured before the plan, followed by a direct PDF download and Turnstile.
- The PDF now uses the new palette.

**Security**
- Turnstile is verified on the server.
- Same-origin check, 64 KB body limit, existing rate limits and a honeypot.
- Content Security Policy, HSTS and other security headers.
- Server code imports `server-only`, so it is never bundled for the browser.

**SEO and AEO**
- Per-page titles, descriptions and canonical URLs.
- JSON-LD: Organization, WebSite, Service, BreadcrumbList, FAQPage, Person, Article (with citations), WebApplication and ContactPage.
- `sitemap.xml`, `robots.txt` (with 13 named AI crawlers allowed) and `llms.txt` generated from the site data.

## Preserved

- All existing URLs except two groups, which now redirect:
  - `/insights` and its subpaths go to `https://blog.ensual.in/` (308).
  - The three retired concept case studies go to `/case-studies` (308).
- The planner engine and its assumptions.
- Email delivery code (Resend or SMTP).
- Phone and email details, brand assets, the `/brand` page and the legal pages.

## Testing done

| Check | Result |
| --- | --- |
| `npm run typecheck` | Pass |
| `npm run build` | Pass. 33 routes, APIs dynamic |
| `npm test` (planner maths, 6 tests) | Pass |
| All 18 routes and the 404 | 200, 404 for the 404 page, and redirects as listed above |
| `/api/contact` with an empty body | 400 with field errors |
| `/api/contact` from another origin | 403 |
| Planner end to end | Contact gate works, validation works, PDF `Ensual-media-plan.pdf` (3 pages) downloads, then the send returns a 503 with an honest message (no SMTP locally) |
| Mobile at 375 px | No horizontal overflow on home, service, planner, analysis or contact. The mobile menu works |
| Console errors | None |
| Scroll reveals | All 42 elements become visible. Reduced motion disables the animation |

**Fixed during testing**
- Button and section CSS was overriding Tailwind utilities, which, for example, showed the header call to action on mobile.
- The Media Planner header text was invisible.
- The old split-text heroes were replaced.
- Text above the H1 on Contact and Brand was removed.
- Em dashes, semicolons and "ENSUAL" in body copy were cleaned up.

**Not tested**
- Real email delivery and Turnstile with live keys (none are configured).
- A Lighthouse run.
- Screen-reader testing.
- Hostinger itself.

## Owner decisions and items still open

1. **Git identity:** set a name and email so the staged work can be committed.
2. **Platform logos:** LinkedIn, Amazon, Flipkart, Meesho, Myntra, Blinkit, Zepto and Swiggy Instamart currently show their names only. I need permission to download each official logo from its brand or press page.
3. **Keys:** a Turnstile site key and secret, plus SMTP or Resend credentials, entered in Hostinger. They must not be committed.
4. **Social profile URLs:** these hide automatically until they are set.
5. **Photos:** the About page shows all four leaders with AI-generated placeholder portraits. Replace each file in `public/team/` with the real photo before launch (keep the file name, or update the path in `src/data/people.ts`), then set `placeholderPhoto: false`.
6. **Partner badges:** they were removed from the homepage. I need proof before showing any badge.
7. **Walmart:** it is still mentioned in the marketplace and retail media service copy. Keep it or remove it?
8. **SEO/AEO as a service:** add it only if Ensual offers it.
9. **Blog subdomain:** blog.ensual.in has no DNS record yet. Until it does, the Blog link and the `/insights` redirects lead nowhere.
10. **Case studies:** the brief asks for 20 analyses and there are 6. Before publishing, the research caveats need review, in particular the Lenskart revenue figure, which differs between sources.
11. **Legacy case studies:** confirm the status of the Laughing Cow, Kinder Joy and Eva studies.
12. **Contact page promise:** it says Ensual replies within one business day. Confirm that is accurate.
13. **Legal review:** the legal pages are still templates.
14. **Deployment:** the move from the static `dist` site to a Node app needs your approval. The steps are in the README.
