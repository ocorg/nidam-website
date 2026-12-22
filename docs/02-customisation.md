# NiDam Website — Handoff Documentation

## 02 · Customisation Guide

---

### A · Updating contact URLs & info

Open **`lib/constants.ts`** — this is the single source of truth for all external links and contact info used across the site:

```ts
// lib/constants.ts

export const WHATSAPP_URL =
  "https://wa.me/212XXXXXXXXX?text=...";   // ← Replace 212XXXXXXXXX with real number
                                             //   Keep the pre-filled text or edit it

export const CALENDLY_URL = "https://calendly.com/PLACEHOLDER";  // ← Replace PLACEHOLDER

export const EMAIL = "contact@nidam.ma";    // ← Update if address changes

export const LOCATION = "Meknès, Maroc";   // ← Update if office moves
```

Every CTA button, footer link, and WhatsApp reference across all 7 sections reads from this file. Change it once and it propagates everywhere.

---

### B · Adding real project screenshots

The `ProjectScreenshot` component in `components/sections/Projects.tsx` accepts an optional `src` prop. When `src` is absent it renders a dark placeholder; when present it renders a full `next/image`.

**Step 1** — Add your screenshot files to `public/screenshots/`:
```
public/
  screenshots/
    bzg-group-terminal.png
    solident-terminal.png
```

**Step 2** — Open `components/sections/Projects.tsx` and locate the two `<ProjectScreenshot>` usages. Pass the `src` prop:

```tsx
{/* BZG Group Terminal */}
<ProjectScreenshot
  src="/screenshots/bzg-group-terminal.png"
  alt="BZG Group Terminal"
/>

{/* Solident Terminal */}
<ProjectScreenshot
  src="/screenshots/solident-terminal.png"
  alt="Solident Terminal"
/>
```

The images are rendered with `fill` + `object-cover` inside an `aspect-video` container. Any 16:9 screenshot will look perfect at any screen size.

---

### C · Updating pricing figures

All pricing copy lives in **`messages/fr.json`**, **`messages/en.json`**, and **`messages/ar.json`** under the `"pricing"` key.

Fields to update when prices change:

| Key | Current value (FR) |
|-----|--------------------|
| `starter_price` | `"8 000 – 12 000 DH"` |
| `starter_monthly` | `"+ 500 DH / mois"` |
| `growth_price` | `"20 000 – 45 000 DH"` |
| `growth_monthly` | `"+ 1 000 – 1 500 DH / mois"` |
| `scale_price` | `"3 000 – 5 000 DH / mois"` |
| `pricing_note` | The MOUSSANADA disclaimer paragraph |

Remember to update all three locale files (`fr.json`, `en.json`, `ar.json`) when you change prices — they each have their own formatted versions.

---

### D · Adding a new translation string

1. Add the key to all three files under the appropriate namespace:
   ```json
   // messages/fr.json
   { "hero": { "new_key": "Nouveau texte" } }
   // messages/en.json
   { "hero": { "new_key": "New text" } }
   // messages/ar.json
   { "hero": { "new_key": "نص جديد" } }
   ```

2. Use it in any component:
   ```tsx
   const t = useTranslations('hero');
   <p>{t('new_key')}</p>
   ```

---

### E · Brand colours

All brand colours are used as inline Tailwind hex values. The canonical palette:

| Token | Hex | Usage |
|-------|-----|-------|
| Primary green | `#09B43A` | CTAs, accents, icons, borders |
| Primary navy | `#1B2D4F` | Headings, sidebar, CTA section bg |
| Light surface | `#F0FBF3` | Badges, icon wrappers, hero badge bg |
| Text secondary | `#4A5568` | Body copy, subtitles |
| Border | `#E2E8F0` | Card borders, separators |

To update a colour globally, use VS Code find-replace across `components/` for the hex value.

---

### F · Restoring next/font/google (production font loading)

The production `app/[locale]/layout.tsx` uses `next/font/google` to load Inter and Cairo. This is the recommended approach for Next.js deployments — fonts are self-hosted and inlined at build time.

If you encounter font-fetch errors during local build (network restriction), temporarily switch to the `<link>` approach and revert before deploying:

```tsx
// Temporary local workaround only — revert before deploy
<head>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Cairo:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>{`:root { --font-inter: 'Inter'; --font-cairo: 'Cairo'; }`}</style>
</head>
```
