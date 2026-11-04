import { getRequestConfig } from 'next-intl/server';

const LOCALES = ['fr', 'en', 'ar'];

export default getRequestConfig(async ({ requestLocale }) => {
  // The locale comes from the [locale] URL segment; fall back to French if it is missing or unknown.
  const requested = await requestLocale;
  const locale = requested && LOCALES.includes(requested) ? requested : 'fr';
  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
