# Levee product site and growth console

Official product website for **Levee** by **Dunes Pathway Inc**, plus an admin "Growth Console" for content, search/AI visibility and analytics.

Stack: Next.js 15 (App Router, TypeScript, server components) · Supabase (optional but recommended for persistent admin data) · deploy on Vercel.

## What is implemented

**Public site (all server-rendered / statically optimised)**
- Home, Product, Pricing, Download (APK), Open source, FAQ, About, Contact, Changelog, Use cases, Articles, Knowledge centre, Privacy, Terms, custom 404.
- Per-page titles, descriptions, canonicals, Open Graph and Twitter cards, generated OG image, sitemap.xml (updates from content), robots.txt (search vs training crawler rules, configurable), manifest, `/llms.txt` plain-text product summary.
- JSON-LD: Organization, WebSite, WebPage, SoftwareApplication, Product, Service, Offer, BreadcrumbList, FAQPage, BlogPosting, TechArticle, HowTo, CollectionPage. No fake reviews, ratings or testimonials anywhere.
- Clean URLs, breadcrumbs, internal linking, redirects (`/features`, `/docs`, `/articles`), image alt text, mobile responsive, no external fonts or trackers.

**Referral tracking**
- `POST /api/track` records first-party page-view events with derived source (`chatgpt`, `perplexity`, `gemini`, `copilot`, `claude`, `google`, `bing`, UTMs, referrer). No cookies, no personal data. Conversion events via `event: "conversion"`.
- Private paths (`/admin`, `/api`) are never tracked and are blocked in robots.txt.

**Growth Console (`/admin`)**
- Sidebar: Overview, AI Visibility, Organic Traffic, SEO Audit, Content Studio, Knowledge Center, Citation Monitoring, Competitor Intelligence, Conversion Funnel, Social Distribution, Brand Identity, Integrations, Reports, Settings.
- Content Studio / Knowledge Center: article CRUD, drafts, scheduled publishing, categories, tags, SEO title, meta description, slug, featured flag, preview, sanitised rich-text editor (headings, lists, tables, links, images, code blocks, quotes).
- AI assistant: blog, tutorial, FAQ, comparison, landing page, product description, SEO title, meta description, social caption, announcement. Uses OpenAI when `OPENAI_API_KEY` is set; otherwise deterministic factual templates. Output is always a draft.
- SEO Audit: crawls the live public pages and checks title, meta description, canonical, H1, JSON-LD, alt text, OG/Twitter tags, viewport, indexability, content depth, robots.txt, sitemap and broken internal links. Transparent score (pass 1, warn 0.5, fail 0) and auto-generated recommendations with priority, explanation and action.
- Citation Monitoring: configure queries; run probes only when `PERPLEXITY_API_KEY` is set. Records mention, citation URL, competing products and observation, labelled as API-generated answers.
- Competitor Intelligence: store public positioning/pricing/features and get content prompts.
- Conversion Funnel: verified stages from own tracking; stages needing the product database are shown as "not connected", not estimated.
- Social Distribution: generate platform drafts (X, LinkedIn, Facebook, Instagram, TikTok, YouTube) with UTM links; copy or open share links. No auto-posting.
- Brand Identity: edits flow to the About page. Integrations: live status from server env vars, never exposes secrets. Reports: print/PDF and JSON export. Settings: crawler preferences, storage and security status.

## Environment variables

Copy `.env.example` to `.env.local` for local development. On Vercel, add them in Project → Settings → Environment Variables.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical origin, e.g. `https://your-domain.dev` |
| `NEXT_PUBLIC_APK_URL` | No | Direct APK link. If empty, `public/downloads/levee.apk` is used. |
| `ADMIN_PASSWORD` | For `/admin` | Admin password |
| `ADMIN_SESSION_SECRET` | For `/admin` | Random 32+ char string to sign the session cookie |
| `NEXT_PUBLIC_SUPABASE_URL` | Recommended | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Recommended | Server-only key; persists CMS, events and settings |
| `OPENAI_API_KEY`, `OPENAI_MODEL` | Optional | AI drafts |
| `PERPLEXITY_API_KEY` | Optional | Visibility probes |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | Optional | Search Console import (interface prepared) |
| `GOOGLE_ANALYTICS_ID` | Optional | GA measurement ID |
| `BING_WEBMASTER_API_KEY` | Optional | Bing Webmaster |
| `INDEXNOW_KEY` | Optional | IndexNow ping after audit |

Never put secret keys in `NEXT_PUBLIC_*` variables or in client code.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3001
npm run build      # production build
```

For local admin without Supabase, data is stored in `.data/store.json`.

## Database migration

Run `supabase/migrations/0001_organic_growth.sql` in the Supabase SQL editor of the Levee project. It only creates new tables and enables RLS with no public policies (service-role access only). It does not alter existing Levee tables.

## Download file

Put the signed Android build at `public/downloads/levee.apk` (or set `NEXT_PUBLIC_APK_URL`). Until then the download page states clearly that the file is not attached. No placeholder APK is served.

## Custom domain (.dev)

1. Register a `.dev` domain (for example `leveeapp.dev`) — `levee.dev` belongs to another company.
2. Add the domain to the Vercel project (Domains → Add) and follow the DNS records Vercel shows.
3. If DNS is on Cloudflare: add the zone, then add the CNAME/A records Vercel shows (CNAME `@` → `cname.vercel-dns.com`, `www` → same), proxy can stay on or off; wait for Vercel to verify.
4. Set `NEXT_PUBLIC_SITE_URL=https://your-domain.dev` and redeploy so canonicals, sitemap and structured data use it.

## Notes and honest limits

- The Levee product source was not available in this workspace, so this site is a separate Next.js project. It does not modify the existing `levee-brown.vercel.app` app.
- Google Search Console impressions/clicks and Bing data are not shown because no credentials are connected.
- Stages of the funnel that need product database access are labelled "not connected".
- Publishing to social platforms is not enabled — only draft generation and share links.
