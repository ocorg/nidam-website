# NiDam Website — Handoff Documentation

## 03 · Deployment & Local Dev

---

### Local development

```bash
# Install dependencies (if not already done)
npm install

# Start dev server
npm run dev
# → http://localhost:3000       (redirects to /fr)
# → http://localhost:3000/en
# → http://localhost:3000/ar
```

### Production build

```bash
npm run build
npm start
```

### Deploy to Vercel (recommended)

1. Push to a GitHub repository.
2. Import the repo in [vercel.com](https://vercel.com).
3. Vercel auto-detects Next.js — no extra configuration needed.
4. The `next-intl` middleware handles locale routing automatically.

No environment variables are required. All URLs are in `lib/constants.ts`.

---

### RTL testing

To test the Arabic layout:
- Navigate to `http://localhost:3000/ar`
- The `<html>` element will have `lang="ar"` and `dir="rtl"`
- The Cairo font loads automatically
- All Tailwind `rtl:` variant classes apply

Key RTL behaviours implemented:
- Navbar logo/CTA direction reverses (`rtl:flex-row-reverse`)
- Hero columns are read right-to-left (CSS grid reverses automatically with `dir="rtl"`)
- Hero badge, heading, subtitle align right (`rtl:text-right`)
- CTA button rows reverse (`rtl:flex-row-reverse`)
- Footer bottom bar reverses
- ArrowRight icon in About section rotates 180° in RTL (`rtl:rotate-180`)
- Numbers always display LTR (`.ltr-numbers` utility class in `globals.css`)

---

### Scroll animations

All entrance animations use Framer Motion with these standard settings:

```tsx
initial={{ opacity: 0, y: 24 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.5 }}
```

Cards in grids use `delay: index * 0.1` for stagger. To disable animations (e.g. for reduced motion), wrap each `motion.div` in a check against `window.matchMedia('(prefers-reduced-motion: reduce)')`.

---

### Adding a new section

1. Create `components/sections/NewSection.tsx` with `'use client'` if it uses animations.
2. Add an `id` attribute matching the nav link anchor.
3. Import and add it to `app/[locale]/page.tsx` in the correct order.
4. Add translation keys to all three `messages/*.json` files.
5. Add a nav link entry in `components/Navbar.tsx` `NAV_LINKS` array if needed.

---

### Adding a new locale

1. Add the locale code to `lib/navigation.ts`:
   ```ts
   export const locales = ['fr', 'en', 'ar', 'es'] as const;
   ```
2. Update `i18n.ts` if it has an explicit locales array.
3. Update `middleware.ts` locales list.
4. Create `messages/es.json` with all keys.
5. Add the locale button to the Navbar `LOCALES` array.

---

### Performance notes

- The `/[locale]` route is dynamic (`ƒ`) because it reads locale params at request time.
- First Load JS is ~156 kB — well within acceptable bounds for a marketing site.
- `ZelligePattern` is a server component (pure SVG, no JS).
- All Framer Motion animations are `viewport: { once: true }` — they only run once per page load.
- `next/image` is used for all project screenshots with `fill` + `object-cover`.
