import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

// Languages and URL rules, shared by the proxy (proxy.ts), the request config (i18n.ts) and links.
export const routing = defineRouting({
  locales: ['fr', 'en', 'ar'],
  defaultLocale: 'fr', // "/" → "/fr"
  localePrefix: 'always', // every URL starts with its language (clearer for multilingual SEO)
});

export const locales = routing.locales;
export type Locale = (typeof locales)[number];

// Locale-aware replacements for next/link and next/navigation
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
