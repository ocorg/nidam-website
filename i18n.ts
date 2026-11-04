import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './lib/navigation';

export default getRequestConfig(async ({ requestLocale }) => {
  // The locale comes from the [locale] URL segment; fall back to French if it is missing or unknown.
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
