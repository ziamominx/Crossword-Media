# Crossword Media — Integrated Media & Brand Solutions

A complete, production-ready corporate website for **Crossword Media**, built as a
premium hybrid of cinematic media photography and quiet editorial layout.

> Connecting Brands. Creating Impact.

---

## 1. What is included

### Pages

| Route | Purpose |
| --- | --- |
| `/` | Homepage — Media & Advertising dedicated page: supplied brand board at the top, headline, six media capabilities, overview, campaign applications, process, industries and FAQs |
| `/about` | Who we are, vision, mission, five beliefs, business ecosystem diagram |
| `/services` | Services overview across the three verticals + planning principles |
| `/digital-social-media` | Digital & Social Media dedicated page — supplied board, headline, social, digital media, performance, brand integration and influencer marketing |
| `/brands-influencers-podcasts` | Brands, Influencers & Podcasts dedicated page — supplied board, interviews, PR, podcasts, personal branding, awards, celebrity integration |
| `/services/media-advertising`, `/services/digital-performance`, `/services/pr-content-brand-influence` | Permanent redirects to the dedicated pages above (home, digital, brands) |
| `/services/[vertical]/[service]` | Individual page for every capability (17 pages) — scope, formats, applications, campaign visual, process, related services |
| `/our-work` | Filterable portfolio index |
| `/our-work/[slug]` | Project detail — objective, challenge, strategy, services, execution, results, related |
| `/industries` | Seven industry approaches with audience needs and opportunities |
| `/insights` | Featured article, search, category filters |
| `/insights/[slug]` | Article page with metadata, structured data, sharing and related reading |
| `/contact` | Enquiry form, direct contact panel, process, FAQs |
| `/thank-you` | Standalone confirmation route |
| `/privacy`, `/terms` | Legal pages (templates flagged for legal review) |
| `/admin` | Protected lead dashboard (local file or Supabase) |
| `/admin/login` | Admin authentication |
| `/sitemap.xml`, `/robots.txt` | Generated technical SEO routes |
| `404` | Branded not-found page |

Every navigation link, CTA, service anchor, filter, form state and detail route is
wired and functional.

### Functionality

- Sticky transparent → solid navigation, accessible mega menu (`aria-expanded`,
  Escape to close, focus + hover), active-page indication.
- Full-screen mobile navigation with service accordion, scroll lock and focus styles.
- Scroll-reveal motion via `IntersectionObserver`; `prefers-reduced-motion` respected
  globally (CSS reduces all animation/transition durations).
- Hover image zoom, animated arrows, marquee service strip, hero stagger animation,
  slow parallax-style hero pan.
- Portfolio category filters, insights search + category filters with live counts and
  empty state.
- Enquiry form: client validation, server validation (Zod), loading/success/error
  states, reference number, honeypot + timing + rate limiting + optional Turnstile.
- Lead storage (local JSON or Supabase), optional email notification (Resend),
  protected admin dashboard with lead statuses.
- Floating contact/WhatsApp button, click-to-call, mailto links, back-to-top.
- GA4 loader gated on env var + custom event tracking; Search Console verification
  support.
- JSON-LD: Organization, WebSite, BreadcrumbList, Service, Article, ContactPage.
- Sitemap, robots, canonical URLs, Open Graph and Twitter cards on every page.

---

## 2. Technology stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript (strict) |
| Styling | Tailwind CSS 3.4 + a small custom component layer (`app/globals.css`) |
| Typeface | Space Grotesk (display) + Inter (body), self-hosted at build time via `next/font` |
| Icons | Lucide |
| Motion | CSS transitions/keyframes + `IntersectionObserver` (`components/Reveal.tsx`) — no runtime animation dependency |
| Validation | Zod (shared client/server schema) |
| Data (optional) | Supabase (Postgres via REST, server-side only) |
| Email (optional) | Resend (REST) |
| Analytics (optional) | Google Analytics 4 |

No API key is referenced in client-side code. Only `NEXT_PUBLIC_*` values reach the
browser.

---

## 3. Project structure

```
app/
  layout.tsx                    Root shell: fonts, nav, footer, analytics, metadata
  page.tsx                      Homepage (13 sections)
  globals.css                   Design tokens + component layer
  about/ services/ our-work/ industries/ insights/ contact/
  privacy/ terms/ thank-you/ not-found.tsx
  admin/                        Protected dashboard + login
  api/enquiry/                  Enquiry endpoint (validation, spam, storage, email)
  api/admin/                    login, logout, lead status
  sitemap.ts  robots.ts
components/
  Navbar, Footer, BrandMark, WhatsAppButton, BackToTop, Analytics, JsonLd
  PageHero, SectionHeading, CtaBand, Reveal, FaqAccordion
  VerticalCards, IndustriesGrid, ProcessTimeline, ProjectCard, PortfolioGrid
  ArticleCard, InsightsBrowser, EnquiryForm, LeadBoard, AdminLoginForm
  ServiceVerticalPage         Reusable three-vertical landing template
content/
  site.ts                     Company, nav, contact, form options
  services.ts                 Three verticals + capabilities + FAQs + landing copy
  industries.ts               Seven industries
  work.ts                     Portfolio collection (labelled illustrative content)
  insights.ts                 Editorial collection
  trust.ts                    Client logos + testimonials (empty by design)
lib/
  seo.ts  analytics.ts  enquiry-schema.ts  leads.ts  auth.ts  rate-limit.ts  utils.ts
public/
  images/                     Cinematic photography generated for this build
  brand/                      The three supplied brand visuals (vertical pages)
  sponsors/                   Supplied partner logos (Prince Pipes)
  videos/                     Sponsor film used in the homepage spotlight
```

### Design system

- Midnight Navy `#0B1428`, Deep Navy `#111D35`, Secondary Blue `#18243D`
- Brand Yellow `#F5B900`, White, Light Grey `#F3F5F8`, Muted `#929BAA`, Ink `#111827`
- Fluid type scale (`text-display-xl` … `text-display-sm`) built with `clamp()`
- Section rhythm `clamp(4.5rem, 9vw, 9rem)`; shell max-width `1320px`
- Yellow is reserved for accents, primary CTAs, hover states and key words.

---

## 4. Content and CMS architecture

The site ships with a **typed, file-based content layer** shaped exactly like a
headless CMS. Components read from `content/*` only, so swapping the source does not
require component changes.

To move to Sanity or Strapi:

1. Create document types mirroring the TypeScript types in `content/`.
2. Replace the exported arrays with async fetch functions (same field names).
3. Update the consuming server components to `await` the data; keep client
   components receiving plain serialisable props (as now).

Document types and fields:

**Project** (`content/work.ts`) — title, slug, client, category, industry, year,
featured image, summary, objective, challenge, strategy, services[], execution[],
results[], related services, publication status (`isSample`), SEO (derived).

**Article** (`content/insights.ts`) — title, slug, category, excerpt, featured image,
author, date, reading time, body blocks (`p`, `h2`, `h3`, `ul`, `quote`), featured
flag, publication status (`isSample`), SEO title/description (via `buildMetadata`).

**Service vertical** (`content/services.ts`) — number, title, hero, overview,
capabilities (description, formats, applications, image), campaign applications,
reasons, process, FAQs, closing CTA.

**Industry** (`content/industries.ts`) — name, icon, overview, audience needs,
opportunities, relevant services.

**Client logo / testimonial** (`content/trust.ts`) — empty arrays. The site renders an
editorial statement and a CMS-ready placeholder wall until approved entries exist.
Testimonials are hidden entirely while the array is empty.

**Site settings** (`content/site.ts` + env) — contact details, hours, social links,
navigation and enquiry form options.

> No client names, logos, testimonials, campaign results, awards, partnerships or
> contact details are invented anywhere in the codebase. Portfolio items are labelled
> "Illustrative example" in the UI and on their detail pages.

---

## 5. Environment variables

Copy `.env.example` to `.env.local`. The site runs without any key; missing
integrations degrade gracefully and are reported honestly in the UI.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical origin for metadata, sitemap, JSON-LD |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Recommended | Business email (placeholder hidden if `.example`) |
| `NEXT_PUBLIC_CONTACT_PHONE` | Recommended | Telephone / click-to-call |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional | Digits only, e.g. `919876543210`. Floating button falls back to a contact button when empty |
| `NEXT_PUBLIC_OFFICE_ADDRESS` | Optional | Footer + contact panel |
| `NEXT_PUBLIC_BUSINESS_HOURS` | Optional | Contact panel |
| `NEXT_PUBLIC_SOCIAL_*` | Optional | LinkedIn, Instagram, Facebook, YouTube — hidden when empty |
| `RESEND_API_KEY` | Optional | Email notification of new enquiries |
| `ENQUIRY_FROM_EMAIL` / `ENQUIRY_TO_EMAIL` | With Resend | Verified sender and recipient |
| `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` | Optional | Durable lead storage (server-only) |
| `NEXT_PUBLIC_GA_ID` | Optional | GA4 measurement ID |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional | Search Console meta verification |
| `ADMIN_PASSWORD` / `ADMIN_SESSION_SECRET` | For `/admin` | Long random values; never `NEXT_PUBLIC_` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Optional | Cloudflare Turnstile spam protection |

---

## 6. Enquiry pipeline

`POST /api/enquiry`

1. Rate limit per IP (5 per 10 minutes, in-memory).
2. Zod validation of every field (shared with the client).
3. Honeypot field + minimum completion time + optional Turnstile verification.
4. Persist the lead:
   - Supabase when `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` are set, otherwise
   - `.data/enquiries.json` (local / single persistent server).
5. Send the notification email through Resend when configured and mark `notified`.
6. Respond with the lead reference (`CM-…`) used by the success state.

The success screen says the enquiry has been **recorded** — it never claims an email
was sent when Resend is not configured.

### Supabase table

```sql
create table public.enquiries (
  id text primary key,
  full_name text not null,
  company text not null,
  designation text,
  email text not null,
  phone text not null,
  service text not null,
  objective text not null,
  budget text,
  location text,
  message text not null,
  source text default 'website',
  status text default 'New',
  notified boolean default false,
  created_at timestamptz default now()
);

alter table public.enquiries enable row level security;
-- No public policies: only the service-role key (server) may read or write.
```

Lead statuses: `New`, `Contacted`, `Qualified`, `Proposal Sent`, `Converted`, `Closed`.

### Admin

`/admin` requires `ADMIN_PASSWORD`. A successful login sets an HMAC-signed,
`httpOnly`, `sameSite=strict`, 8-hour cookie (`ADMIN_SESSION_SECRET`). Login is rate
limited. `/admin` and `/api/` are excluded in `robots.ts` and the admin pages are
`noindex`.

> On serverless hosting the local JSON store is ephemeral — configure Supabase for
> durable production leads. The in-memory rate limiter is per-instance; use a shared
> store for multi-instance deployments.

---

## 7. Analytics events

Set `NEXT_PUBLIC_GA_ID` to activate GA4 (`components/Analytics.tsx`). Events emitted by
the build:

`page_view` (initial + client-side route changes), `contact_cta_click`,
`enquiry_form_start`, `service_interest_select`, `enquiry_form_submit`,
`whatsapp_click`.

`lib/analytics.ts` also exposes `track()` for `service_page_view`,
`portfolio_view`, `phone_click` and `email_click`, ready to wire to additional
interaction points. Mark `enquiry_form_submit` as a conversion in GA4. Search Console
verification is supported via `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.

A cookie-consent manager is **not** included; add one before enabling GA4 in
jurisdictions that require prior consent.

---

## 8. SEO and performance

- Semantic landmarks and a single `h1` per page; ordered headings.
- Per-page canonical URLs, Open Graph, Twitter cards, descriptions and slugs.
- JSON-LD for Organization, WebSite, BreadcrumbList, Service, Article, ContactPage —
  no fabricated addresses or ratings.
- `next/image` with AVIF/WebP, responsive `sizes`, lazy loading below the fold and
  priority only on hero images.
- `next/font` self-hosting with `display: swap`; no layout-shifting font requests.
- Minimal client JavaScript: filters, form, navigation and the admin board only.
- Security headers (`nosniff`, `SAMEORIGIN`, referrer policy, permissions policy, HSTS)
  configured in `next.config.ts`.

---

## 9. Local development and deployment

```bash
bun install          # or npm install
bun run dev          # http://localhost:3000
bun run typecheck
bun run build && bun run start
```

Deployment:

1. Push the repository to your host (Vercel, Netlify, or any Node 20+ server).
2. Add the environment variables from section 5 to the hosting platform.
3. Set `NEXT_PUBLIC_SITE_URL` to the production origin, then redeploy.
4. Configure the domain and TLS (HTTPS is required for secure cookies and HSTS).
5. Create the Supabase table if durable leads are required, and verify Resend sender
   domain.
6. Submit `/sitemap.xml` in Google Search Console.

`npm run build` produces a fully static marketing site plus dynamic `/contact`,
`/admin` and API routes.

---

## 10. Remaining integrations and placeholders

| Item | Status | Action required |
| --- | --- | --- |
| Business email, telephone, WhatsApp, office address | Placeholders (`*.example` / `0000`) | Provide real details, set env vars |
| Social profiles | Hidden until supplied | Set `NEXT_PUBLIC_SOCIAL_*` |
| Client logos / testimonials | Deliberately empty | Supply written-approved entries in `content/trust.ts` |
| Portfolio case studies | 6 clearly labelled illustrative examples | Replace with approved projects, set `isSample: false`, add verified results |
| Insights articles | 6 sample editorial pieces, labelled | Replace with real editorial or connect CMS |
| Resend email | Integration built, not configured | Set API key + verified sender/recipient |
| Supabase storage | Integration built, not configured | Create table, set URL + service role key |
| GA4 / Search Console | Integration built, not configured | Set measurement and verification IDs |
| Turnstile | Optional, not configured | Add site + secret keys |
| Cookie consent | Not included | Add a CMP before enabling analytics where required |
| Legal entity, jurisdiction, data-protection contact | Placeholders | Legal review and supply |
| Imagery licensing | Cinematic images generated for this build; three supplied brand visuals used on the matching vertical pages | Confirm usage rights before commercial launch |

---

## 11. Notes on the three supplied brand visuals

The three client-supplied designs (`public/brand/*.webp`) are used as the vertical
campaign visuals on the three service landing pages, directly under each hero. They
are **not** used as page backgrounds, and every headline, card and CTA is rendered as
live, accessible HTML rather than baked into an image. All other photography is
cinematic art direction generated for this build.
