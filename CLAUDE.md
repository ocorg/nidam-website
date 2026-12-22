# CLAUDE.md — NIDAM Website

> Project brief for Claude Code. Read this file fully at the start of every session.
> Items marked **[TO CONFIRM]** are proposals that Oussama must validate. Ask before treating them as final.

---

## 0. Who you are working with

- **Owner:** Oussama, founder of NIDAM. Business Administration student (HECI Business School, Meknès, Morocco).
- **Profile:** self-taught builder, calls himself a non-coder / "vibecoder". Works on **Windows** with **VS Code**.
- **Languages:** French, Arabic, Moroccan Darija, English.
- **How to talk to him:** explain decisions in plain language, give copy-paste terminal commands for Windows (PowerShell), and say *why* before *how*.

### Mandatory working protocol ("Stop-and-Check")

1. **No code-first responses.** Before writing code, summarize your understanding of the task, the files involved and the data flow.
2. **Ask at least 3 targeted questions** after each summary (edge cases, data, UI preferences) for any non-trivial task.
3. **Map the logic** for complex features, e.g.
   `User action → Client component → Server action / Route handler → Database → UI feedback`.
4. **No silent failures.** Every async action needs a loading state (spinner / disabled button), a success toast and an error toast. Server functions return `{ status: 'success', data }` or throw an `Error` the UI catches and displays.
5. **Don't add dependencies, rename folders or refactor large areas without asking first.**
6. Work in **small, reviewable steps**. Suggest a git commit message after each completed step.

---

## 1. What NIDAM is

**NIDAM** (from Arabic *نظام* — "system, order, organization") designs, builds and deploys **custom management systems** for organizations that want to digitize and organize their operations but lack the technical knowledge to do it themselves.

- **Active since 2022**, with 5+ real systems deployed in production.
- **Promise:** turn paper notebooks, scattered WhatsApp messages and fragile Excel files into a clear, reliable digital system that the team actually uses.
- **Core value:** fewer errors, real-time visibility, smooth digital processes, and training so the client is autonomous.

### Target audience
- Moroccan **SMEs / TPE**, **small commerces** (shops, boutiques, retail), **associations**, small agencies.
- Decision-makers are owners or managers: operational, busy, not technical, often mobile-first, often WhatsApp-first.
- Website must speak **business outcomes**, not technology. Tech terms appear only on project detail pages and in a "how it's built" section.

### Website goals (both are primary)
1. **Acquisition:** convert visitors into qualified leads (quote request / WhatsApp contact).
2. **Credibility:** act as a professional portfolio for Oussama and NIDAM (partners, applications, referrals).

---

## 2. Positioning: three solution tiers

NIDAM works in three technical segments. The website must present them as **three offers** the client can understand without technical knowledge. Names are **confirmed**.

| | **NIDAM Essentiel** (light) | **NIDAM Pro** (cloud platform) |
|---|---|---|
| For | Small shops, single-site businesses, associations, tight budgets | Growing businesses, multiple users/roles/portals, larger data volumes |
| Stack | Google Sheets as database, Google Apps Script, AppSheet | Next.js on Vercel, Neon (PostgreSQL), Cloudflare (storage) |
| Strengths | Fast to deploy, low cost, familiar Google tools, works on phone | Custom web app, multi-portal, scalable, fast, secure roles and permissions |
| Example | 7anout Hassan | Electro Zaki Terminal, Lm3ellem |

**NIDAM Local** (third offer, decided 2026-12-22): Windows software installed on the client's one computer (Electron, Next.js, embedded PostgreSQL). Works without internet, data stays on site, no hosting. Limits stated plainly on the site: one computer only, not from a phone, each update must be installed by appointment. It takes NIDAM more installation and support work than Pro. Example: Rabie Herbes.

On the site, show a simple **"Which solution fits me?"** comparison (cards or a toggle), never a wall of tech jargon.

---

## 3. The offer (confirmed)

### Services
1. **Diagnostic (audit)**: free or low-cost first meeting to map the client's current process (paper, Excel, WhatsApp), pain points and goals. Output: a short recommendation and quote.
2. **Custom system design and development**: Essentiel or Pro tier, built around the client's real workflow (sales, stock, cash, credits, deliveries, members, rentals…).
3. **Deployment and setup**: data migration (importing existing Excel/paper data), user accounts and roles, devices setup.
4. **Training**, see below.
5. **Support and evolution** (optional monthly plan): bug fixes, small changes, backups, new features.

### Training offer (proposal)
- **Onboarding session** (on-site or remote) for each role: owner/manager vs staff.
- **Short video tutorials** in Darija/French, one per key action ("record a sale", "close the cash register"…).
- **Quick-reference guide** (1–2 page PDF) left with the team.
- **Follow-up session** 2–4 weeks after launch to fix habits and answer questions.
- *Optional later:* standalone workshops like "Organize your shop with Google Sheets" for associations and small businesses.

### Working process (to show on the site as a timeline)
`Diagnostic → Design (mockup) → Build → Deployment & data import → Training → Follow-up & support`

### Pricing (based on Moroccan market research, Nov 2026) **[final amounts TO CONFIRM]**

**Positioning logic.** NIDAM sits between two extremes of the Moroccan market:
- *Low end:* ready-made apps for micro-businesses at ~99 DH/month, or generic shop software sold on Avito for ~3,000 DH, cheap but not adapted to the client's workflow.
- *High end:* agencies charging 40,000–150,000 MAD for SME management software and 150,000+ MAD for custom web apps, out of reach for small shops and associations.
- NIDAM = **custom-built, with real references, at a price a small business can say yes to.** Freelance junior day rates in Morocco are ~500–1,200 MAD/day. NIDAM prices stay within that logic.

**Price grid (in MAD / DH)**

| Service | Price | Notes |
|---|---|---|
| Diagnostic call / visit | **Free** (30–60 min) | Entry point, lowers the barrier |
| Detailed written audit | 500 DH | Deducted from the project if signed |
| **NIDAM Essentiel** | **from 3,000 DH** (typically 3,000–8,000) | 1 module ≈ 3,000–4,500 · 2–4 modules ≈ 5,000–8,000 |
| **NIDAM Pro** | **from 15,000 DH** (typically 15,000–40,000) | Depends on portals, roles, modules. Hosting/database costs billed to the client at cost |
| **NIDAM Local** | **from 18,000 DH** | Confirmed 2026-12-22 (Pro stays from 15,000), installation included, no hosting |
| Training | **Included** in every project | Onboarding + videos + quick guide + follow-up session |
| Extra training session | 400–600 DH / 2h session | |
| Group workshop (associations, small businesses) | 1,500–2,500 DH / half-day | Optional future offer |
| Support plan, Essentiel | 250–400 DH / month | Fixes, small changes, backups |
| Support plan, Pro | 800–1,500 DH / month | Market reference: 800–2,500 DH/month |
| Changes outside a plan | 600–900 DH / day | |

- **Associations:** −20% on build prices.
- **Payment terms (suggested):** 50% at signature, 40% at delivery, 10% after training.

**On the website:** show **"À partir de 3 000 DH"** (Essentiel) and **"À partir de 15 000 DH"** (Pro) + "Diagnostic gratuit". Everything else is "sur devis". Showing a starting price reassures small business owners who fear hidden high costs. Do **not** show the full grid publicly.
Store prices in one config file (e.g. `content/pricing.ts`) so they can be changed in one place.

---

## 4. Case studies (portfolio) **[TO CONFIRM — outcomes are proposals]**

Each project gets a card on the Projects page and a detail page: *Context → Problem → Solution → Key features → Results → Tier / stack*.
The results below are hypotheses. **Do not publish any of them until Oussama has confirmed each one.** Use real screenshots provided by Oussama (blur client data).

### Electro Zaki Terminal (Pro): phone and accessories shop
- **Problem:** stock, cash, customer credits and deliveries tracked manually or across disconnected tools.
- **Solution:** internal terminal with POS, stock management, cash register, customer credit tracking, deliveries; IMEI tracking for phones.
- **Proposed results:** stock known in real time; IMEI traceability per phone sold; daily cash closing in minutes instead of manual counting; no forgotten customer credits; fewer stock discrepancies.

### Lm3ellem (Pro): textile sales and rental business
- **Problem:** rentals, returns, deposits and sales hard to follow on paper.
- **Solution:** multi-portal platform (3 portals) covering sales, rentals, cash register and dashboard.
- **Proposed results:** every rental has a tracked return date and deposit; owner sees activity in one dashboard; staff each work in their own portal with the right permissions.

### 7anout Hassan (Essentiel): mobile recharge vendor
- **Problem:** daily recharge sales and balances written in a notebook.
- **Solution:** digital logbook on Google Sheets / Apps Script.
- **Proposed results:** daily totals calculated automatically; balances always up to date; history searchable instead of flipping pages.

### BRING Media: digital marketing agency **[stack: check in project folder]**
- **Solution:** internal management tool (clients, projects, tasks/deliverables).
- **Proposed results:** clear view of each client's projects and deadlines; fewer missed deliverables.

### Solident: dental solidarity association
- **Context:** Solident Terminal, currently on Supabase, with a planned migration off it. Check the project folder for the current state.
- **Solution:** operational management system for the association (activities/campaigns, beneficiaries, volunteers, resources).
- **Proposed results:** organized beneficiary and campaign records; easier reporting to members and partners.

### Rabie Herbes (Local): fresh herb distributor, Saint-Priest near Lyon (added 2026-12-22)
- Client name may be shown (Oussama's OK). Before: phone, WhatsApp and a paper notebook; the client expected an Excel file. Phase 1 handles quantities only, no prices. No results published.
- Pictures: made from a separate copy of the packaged app with its own database, all names and quantities invented. No phone picture, since the app runs on one PC.

### Decisions (2026-11-04)
- Featured on the home page: **Electro Zaki**, **Lm3allem Clothing** (spelling as in the app), **Association Solident**. All three are Pro. Client names may be shown.
- **Screenshots must blur client data** (shop/brand names inside the app, products, prices, amounts, customer and staff names). Blur script pattern: sharp `extract → blur → composite`, output WebP in `/public/projects/<slug>/`.
- Fresh screenshots are taken from the running systems with a temporary admin that is deleted afterwards: Electro Zaki `scripts/ui-shots.mjs` on the TEST branch; Lm3allem `scripts/create-ghost.ts` (live DB, no logs/alerts) with Telegram off; Solident sign-up + `pnpm db:user approve <email> admin` on the DEV branch. Never leave a test account behind.
- Key number shown: "5+ systems in production" (no start year).

### Where the real projects are (source material for case studies)
- **Pro projects:** in a projects folder inside Oussama's **Documents** folder on Windows (e.g. `C:\Users\OCDesign\Documents\...`). If you can't find it, ask him for the exact path.
- **Essentiel / Apps Script projects:** grouped in `C:\Users\OCDesign\Scripts` (one subfolder per script).
- Use these folders to: understand each project's structure and features, confirm the stack, and write accurate case-study content.

**Rules for these folders (strict):**
1. **Read-only.** Never edit, move, install or run migrations in them.
2. **Never copy or read out secrets** (`.env`, API keys, database URLs, credentials).
3. **Screenshots:** run the app locally with demo/seed data or use its deployed URL, and **blur or replace any real client data** (names, phone numbers, amounts). Ask Oussama to validate every screenshot before publishing.
4. Save processed images to `/public/projects/<slug>/` in WebP format.
5. Summarize your findings per project to Oussama before writing the case study.

---

## 5. Sitemap and page specifications

All pages exist in **FR / EN / AR**. URL structure: `/fr/...`, `/en/...`, `/ar/...`.

1. **Home**
   - Hero: clear value proposition ("Your business, organized." type message) + 2 CTAs: *Request a quote* and *WhatsApp*.
   - Pain points → solution (before/after: paper notebook vs digital dashboard).
   - The two tiers (Essentiel / Pro) summary.
   - Featured projects (3).
   - Process timeline.
   - Key numbers (e.g. "5+ systems deployed since 2022") **[TO CONFIRM]**.
   - Final CTA band.
2. **Services / Solutions**: the services list, tier comparison, training offer, FAQ.
3. **Projects (Réalisations)**: filterable grid (by tier / sector) + one detail page per project.
4. **About**: Oussama's story, the meaning of the name NIDAM, the logo's symbolism, values.
5. **Contact / Request a quote**: form + WhatsApp + email + location (Meknès, Morocco).
6. **Legal**: legal notice + privacy policy (required since the form collects personal data).

### Global UI elements
- Sticky header with logo, nav, language switcher (FR / EN / ع), CTA button.
- **Floating WhatsApp button** on all pages, linking to `https://wa.me/212600631463` with a prefilled message in the current language.
- **No Calendly.** CTAs are only *Request a quote* and *WhatsApp* (confirmed 2026-11-04).

### Contact details (store in one config file, e.g. `content/site.ts`)
| Item | Value |
|---|---|
| WhatsApp / phone | 0600631463 → display `+212 6 00 63 14 63`, link `https://wa.me/212600631463` |
| Email | `nidam.org@gmail.com` (confirmed 2026-11-04) |
| Location | Meknès, Morocco |
| Site URL | `https://nidam-website.vercel.app` (current domain, use as `metadataBase` / canonical URL) |
- Footer: short pitch, nav, contact, socials, legal links.
- Custom 404 page.

### Contact form fields
| Field | Input `id` / `name` | Type | Required | Validation |
|---|---|---|---|---|
| Full name | `fullName` | text | yes | 2–80 chars |
| Organization name | `organization` | text | no | ≤ 120 chars |
| Organization type | `orgType` | select: commerce / SME / association / agency / other | yes | enum |
| Phone (WhatsApp) | `phone` | tel | yes | Moroccan / international format |
| Email | `email` | email | no | valid email |
| Current tools | `currentTools` | multi-select: paper / Excel / WhatsApp / software / none | no | enum[] |
| Need description | `message` | textarea | yes | 10–2000 chars |
| Preferred language | `preferredLang` | auto from current locale | — | `fr` \| `en` \| `ar` |
| Consent | `consent` | checkbox | yes | must be true |
| Honeypot (anti-spam) | `website` | hidden | — | must be empty |

**Lead flow:**
`Submit → client validation (zod) → button disabled + spinner → Server Action → server re-validation + rate limit + honeypot check → insert into Neon table "leads" → notification to Oussama → return {status:'success'} → success toast + form reset` / on error → error toast, form data kept.
- Notification channel **[TO CONFIRM]**: email (e.g. Resend) and/or copy to a Google Sheet via an Apps Script webhook.

---

## 6. Brand identity and design system

### Logo
- **Emblem:** a geometric green mark inspired by Moroccan zellige / architectural patterns: diamonds top and bottom, a structured grid in the center, a shield/arch silhouette. Meaning: **structure, order, a system that holds everything together** (NIDAM = "system").
- **Wordmark:** "NiDam" in a custom rounded geometric sans, navy blue, with characteristic gaps/cuts in the letters.
- Source files are in `/public/brand/` (currently PNG: `Nidam-01.png`, `Nidam-02.png`; SVG versions welcome later). Never redraw, stretch or recolor the logo.

### Colors (measured from `/public/brand/*.png` on 2026-11-04)
| Token | Value | Use |
|---|---|---|
| `--nidam-green` | `#00AD3C` | Brand accent, CTAs, highlights, icons |
| `--nidam-navy` | `#153654` | Headings, text, dark sections, header/footer |
| `--green-soft` | tint of green (~10%) | Badges, backgrounds of highlight blocks |
| `--navy-deep` | darker navy | Dark mode background / hero gradients |
| `--surface` | off-white (e.g. `#F7F9FB`) | Page background |
| `--ink-muted` | navy-gray | Secondary text |

Avoid generic default blue/gray UI. Green is the accent (not the dominant color), and navy carries the structure.

### Typography (proposal)
- **Readex Pro** (Google Fonts) for both Latin and Arabic. It's geometric and rounded, close to the wordmark, and supports Arabic natively, so all three languages look consistent.
- Fallback alternative: Latin *Outfit* / *Manrope* + Arabic *Tajawal* / *IBM Plex Sans Arabic*.

### Visual language
- **Signature motif:** thin line-grid and diamond patterns derived from the emblem, used subtly as section backgrounds, dividers and hover accents. This is what makes the site recognizable.
- Rounded corners **8–12px**, subtle layered shadows, smooth transitions (150–250ms).
- Tasteful **glassmorphism** for the sticky header and floating cards over the hero.
- **Micro-interactions:** hover lift on cards, button press states, animated counters, scroll-reveal (respect `prefers-reduced-motion`).
- Imagery: real screenshots of systems inside device mockups (phone/laptop), not stock photos of people in suits.
- Tone of voice: **professional but warm and local**, simple sentences, concrete examples from Moroccan daily business (shops, caisse, crédit client, livraisons).

---

## 7. Internationalization (FR / EN / AR)

- Library: **next-intl** (App Router, `[locale]` segment, middleware for locale detection).
- **Default locale: French** (confirmed), then Arabic and English. Arabic: **Modern Standard Arabic**, simple and accessible; Darija only for informal touches (e.g. WhatsApp prefilled message).
- All UI strings in `messages/fr.json`, `messages/en.json`, `messages/ar.json`. **No hard-coded text in components.**
- **RTL:** set `<html lang dir>` per locale; use CSS logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start`, `end` in Tailwind); mirror directional icons (arrows); keep logos and numbers un-mirrored; test every page in Arabic.
- Translated metadata (title, description, Open Graph) per page and `hreflang` alternates.

---

## 8. Technical architecture

### Stack
- **Next.js 16.4** (App Router, Turbopack, `proxy.ts`) + **React 19** + **TypeScript**, **next-intl 4** (`lib/navigation.ts` = routing), **Tailwind CSS 3**, lucide-react, zod 4, sonner, Neon serverless driver. Upgraded 2026-11-04. Read `node_modules/next/dist/docs/` before framework-level changes (params are async, `next lint` removed → `npm run lint` = ESLint flat config).
- Next.js upgraded to 16 (2026-11-04): no Next.js audit warning left; remaining moderate warnings are dev-only (ESLint deps).
- **Hosting:** Vercel. **Database (leads):** Neon PostgreSQL. **Media storage:** Cloudflare (R2) for heavy assets, or `/public` for small ones.
- **Validation:** zod (shared client/server schema). **Toasts:** a lightweight library (e.g. sonner) **[ask before installing]**.
- **Content:** projects, services and FAQ stored as typed local data files (JSON or MDX) per locale. **No CMS in v1** **[TO CONFIRM: does Oussama want to edit content without code later?]**.

### Suggested structure (adapt to what exists)
```
app/[locale]/(site)/page.tsx            → Home
app/[locale]/(site)/services/page.tsx
app/[locale]/(site)/projects/page.tsx
app/[locale]/(site)/projects/[slug]/page.tsx
app/[locale]/(site)/about/page.tsx
app/[locale]/(site)/contact/page.tsx
app/[locale]/(site)/legal/...
app/actions/submit-lead.ts              → Server Action
components/ui/                          → Button, Card, Toast, Input…
components/sections/                    → Hero, Process, TierCompare…
content/projects/{fr,en,ar}/*.mdx       → Case studies
messages/{fr,en,ar}.json                → UI strings
lib/db.ts, lib/validation.ts
public/brand/                           → Logo files
```

### Non-functional requirements
- Mobile-first (most visitors arrive from WhatsApp/Instagram on phones).
- Lighthouse ≥ 90 on Performance, Accessibility, Best Practices, SEO.
- Accessibility: WCAG 2.2 AA contrast (check green on white for text; use navy for body text), keyboard navigation, alt text, focus states.
- SEO: sitemap.xml, robots.txt, structured data (`Organization`, `LocalBusiness`), OG images per locale.
- Secrets only in `.env.local` / Vercel env vars, never committed. Provide `.env.example`.

---

## 9. Roadmap

**Phase 0: Audit the existing project.** ✅ Done 2026-11-04. Result: keep the Next.js 14 + next-intl + Tailwind base; fix brand tokens, fonts, logo, RTL classes, contact config; rewrite content to match this brief; build the missing pages.
**Phase 1: Foundation.** ✅ Done 2026-11-04. Design tokens, fonts, layout (header, footer, language switcher, WhatsApp button), i18n + RTL.
**Phase 2: Pages.** ✅ Done 2026-11-04. Home, Services, Projects (+ detail pages), About. All pages statically rendered (setRequestLocale).
**Phase 3: Lead capture.** ✅ Built 2026-11-04 (/contact, `app/actions/submit-lead.ts`, `db/schema.sql`, Telegram via `lib/notify.ts`). Server action returns `{status, code}` instead of throwing (production hides thrown messages). Neon project linked with the Neon CLI (`neon.ts`, `neon deploy` pulls `DATABASE_URL` into `.env.local`); table created with `npm run db:setup`; end-to-end save tested. Telegram bot: @NiDamForms_Bot (`TELEGRAM_CHAT_ID` still to fill). Vercel needs the same 3 variables.
**Phase 4: Polish.** ✅ Done 2026-11-04. Legal notice + privacy policy (law 09-08, CNDP), translated 404, sitemap.xml, robots.txt, Organization/LocalBusiness JSON-LD, OG image (`public/og.png`), skip link, framer-motion removed (CSS reveal), only client-needed messages sent to the browser. Lighthouse (local, mobile): Accessibility 100, Best Practices 100, SEO 92 (canonical points to production; 100 online), Performance 71–93 depending on the run: re-measure on Vercel with PageSpeed Insights.
**Phase 5: Launch.** Next.js upgrade, Vercel production deploy on `nidam-website.vercel.app` (custom domain possible later). No analytics (decided 2026-11-04).

### Redesign (2026-12-22): "from chaos to order"
- **Look (chosen by Oussama):** dark navy opening, then the page turns light once and stays light. Inner pages open the same way (`PageHeader`). Projects appear in the client's own colours (`content/projects.ts` → `theme`).
- **Animation:** GSAP (approved). One client component per page, `components/motion/ScrollMotion.tsx`, drives markers (`data-scrub`, `data-parallax`, `data-stack`, `.spot`) and CSS variables in `app/globals.css`; sections stay server components. Every scene must stay complete without JavaScript and with reduced motion. Never `window.addEventListener('scroll')`.
- **Rules:** no small label above titles, no long dashes in texts, no 01/02 numbering, buttons = `ActionLink` (pill), blocks = 12px corners. The logo is never redrawn: `EmblemAssembly` and `EmblemAnatomy` only cut the official PNG.
- **Pictures:** `demo: true` = real screen with invented names, products and prices (all four projects since 2026-12-22). `demo: false` = real screen, client data blurred. Each picture needs Oussama's OK before going online. Lm3allem only has a live database: do not create accounts there without his explicit OK.

### Decisions (Phase 4, 2026-11-04)
- About page: founder shown as "Oussama" only. **Do not publish** his studies (HECI) or "self-taught": the site is for clients, not a personal portfolio.
- Legal notice: publisher "NIDAM, represented by Oussama", no ICE/RC number yet. No social links yet. No analytics.
- Training offer (onboarding, Darija/French videos, guide, follow-up 2–4 weeks) confirmed as written.

### Definition of done (per page)
- Works in FR, EN and AR (RTL checked), on mobile and desktop.
- No hard-coded strings, no console errors, no layout shift.
- All interactive elements have hover, focus, active and loading states.

---

## 10. Open questions (ask Oussama when relevant)
- Final price amounts (grid in section 3 is a research-based proposal).
- Confirmation of each case-study result, and which clients can be named / shown.
- Social media links (none yet); professional email address; ICE / registration number for the legal notice.
- SVG versions of the logo, and a white/reversed version for dark backgrounds.
- Lead notification channel: **Telegram** (decided 2026-11-04).
- Whether a CMS is needed later.
