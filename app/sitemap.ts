import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/content/site';
import { PROJECTS } from '@/content/projects';

const LOCALES = ['fr', 'en', 'ar'] as const;
const PAGES = ['', '/services', '/projects', '/about', '/contact', '/legal/notice', '/legal/privacy', ...PROJECTS.map((p) => `/projects/${p.slug}`)];

// Every page in every language, each listing its translations (hreflang) for search engines.
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: new Date('2026-11-04'),
      changeFrequency: path.startsWith('/legal') ? 'yearly' : 'monthly',
      priority: path === '' ? 1 : path === '/contact' || path === '/services' ? 0.8 : 0.6,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}${path}`])) },
    })),
  );
}
