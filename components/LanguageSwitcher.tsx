'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter, type Locale } from '@/lib/navigation';

const LOCALES: { code: Locale; label: string; name: string }[] = [
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ar', label: 'ع',  name: 'العربية' },
];

export default function LanguageSwitcher({ className = '' }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('nav');

  return (
    // Always FR · EN · ع in the same order, even in Arabic
    <div dir="ltr" role="group" aria-label={t('lang_label')} className={`flex items-center gap-1 ${className}`}>
      {LOCALES.map(({ code, label, name }, i) => {
        const active = locale === code;
        return (
          <span key={code} className="flex items-center gap-1">
            <button
              type="button"
              lang={code}
              onClick={() => router.replace(pathname, { locale: code })}
              aria-label={name}
              aria-current={active ? 'true' : undefined}
              className={`min-w-8 rounded-md px-1.5 py-1 text-sm transition-colors duration-200
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green
                ${code === 'ar' ? 'text-base leading-none' : 'tracking-wide'}
                ${active
                  ? 'font-semibold text-nidam-green-dark'
                  : 'font-medium text-nidam-muted hover:text-nidam-navy'}`}
            >
              {label}
            </button>
            {i < LOCALES.length - 1 && (
              <span aria-hidden="true" className="select-none text-nidam-line">|</span>
            )}
          </span>
        );
      })}
    </div>
  );
}
