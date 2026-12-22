// Public starting prices (in DH). Change them here and the whole site updates.
// The full price grid in CLAUDE.md §3 is NOT shown publicly. Everything else is "sur devis".
export const PRICING = {
  essentiel: { from: 3000 },
  pro:       { from: 15000 },
  local:     { from: 18000 }, // confirmed by Oussama (2026-12-22)
} as const;

export type Tier = keyof typeof PRICING;

// Arabic uses Latin digits in Morocco (ar-MA), e.g. 3.000
const NUMBER_LOCALE: Record<string, string> = { fr: 'fr-FR', en: 'en-US', ar: 'ar-MA' };

export function formatPrice(amount: number, locale: string) {
  return new Intl.NumberFormat(NUMBER_LOCALE[locale] ?? 'fr-FR', {
    numberingSystem: 'latn',
    maximumFractionDigits: 0,
  }).format(amount);
}
