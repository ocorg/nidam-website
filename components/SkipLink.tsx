import { useTranslations } from 'next-intl';

/** Hidden until focused with Tab: lets keyboard users jump over the header. */
export default function SkipLink() {
  const t = useTranslations('nav');
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-nidam-navy focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
    >
      {t('skip')}
    </a>
  );
}
