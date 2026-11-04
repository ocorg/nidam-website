# NiDam Website — Handoff Documentation

## 01 · Overview & Architecture

### What was built

A complete, production-grade trilingual marketing website for NiDam, a digital solutions agency based in Meknès, Morocco. The site targets Moroccan SME decision-makers and is optimised to convert visits into WhatsApp/Calendly enquiries.

### Locales
| Code | Language | Direction | Font |
|------|----------|-----------|------|
| `fr` | French   | LTR       | Inter |
| `en` | English  | LTR       | Inter |
| `ar` | Arabic   | **RTL**   | Cairo |

The default locale (served at `/`) is **French**. Routing is handled by `next-intl` middleware (already configured in `middleware.ts`).

### Tech stack
- **Next.js 14** — App Router, server + client components
- **next-intl 3** — i18n routing, `useTranslations`, `NextIntlClientProvider`
- **Tailwind CSS v3** — utility-first styling, `rtl:` variants for RTL layout
- **Framer Motion** — scroll-triggered entrance animations
- **lucide-react** — icons
- Custom shadcn-compatible UI primitives (`Button`, `Badge`, `Card`) in `components/ui/`

### File tree (new files created)
```
lib/
  constants.ts                  ← URLs, email, location
components/
  Navbar.tsx                    ← Sticky, scroll-aware, mobile drawer
  Footer.tsx                    ← 4-col grid, server component
  ui/
    NiDamIcon.tsx               ← Zellige diamond SVG logo icon
    ZelligePattern.tsx          ← Repeating SVG background texture
    button.tsx                  ← Tailwind Button primitive
    badge.tsx                   ← Tailwind Badge primitive
    card.tsx                    ← Tailwind Card/CardHeader/CardContent
  sections/
    Hero.tsx                    ← Full-height hero with browser mockup
    SocialProof.tsx             ← 3-stat strip
    Services.tsx                ← 3 service cards
    Projects.tsx                ← 2 project showcases
    Pricing.tsx                 ← Starter / Growth / Scale cards
    About.tsx                   ← 2-col text + visual card
    CTASection.tsx              ← Navy CTA band
messages/
  fr.json                       ← French strings
  en.json                       ← English strings
  ar.json                       ← Arabic strings
app/[locale]/
  layout.tsx                    ← Updated: Navbar + Footer wired in
  page.tsx                      ← Assembles all 7 sections
```
