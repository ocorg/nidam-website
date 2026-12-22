import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { locales } from './navigation';

/**
 * Translated title/description + canonical and hreflang links for a page.
 * `path` is the page path without locale, e.g. "/services" ("" for home).
 */
export async function pageMetadata(locale: string, namespace: string, path: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  const title = `${t('meta_title')} | NIDAM`;
  const description = t('meta_description');
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
    },
    openGraph: { title, description, url: `/${locale}${path}`, siteName: 'NIDAM', locale, type: 'website', images: ['/og.png'] },
  };
}
