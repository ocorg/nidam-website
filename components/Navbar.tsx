'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { Link, usePathname } from '@/lib/navigation';

const NAV_LINKS = [
  { key: 'solutions', href: '/services' },
  { key: 'projects',  href: '/projects' },
  { key: 'about',     href: '/about'    },
  { key: 'contact',   href: '/contact'  },
] as const;

/** Floating white bar: the official logo needs a light background, on dark and light pages alike. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations('nav');

  // Escape closes the phone menu; the page behind does not scroll while it is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const isCurrent = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined);
  const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green';

  return (
    <header className="fixed inset-x-3 top-3 z-50 mx-auto max-w-7xl rounded-[12px] border border-white/60 bg-white/90 shadow-[0_12px_40px_-18px_rgb(7_22_38/0.45)] backdrop-blur-xl sm:inset-x-5">
      <div className="flex h-14 items-center justify-between gap-4 px-4 md:h-16 md:px-5">
        <Link href="/" aria-label={t('home_aria')} onClick={() => setOpen(false)} className={`shrink-0 rounded-md ${focus}`}>
          <Logo className="h-7 md:h-8" priority />
        </Link>

        <nav aria-label={t('main_label')} className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              aria-current={isCurrent(href)}
              className={`group relative rounded-full px-4 py-2 text-[0.95rem] font-medium text-nidam-navy/75 transition-colors duration-200 hover:text-nidam-navy aria-[current=page]:text-nidam-navy ${focus}`}
            >
              {t(key)}
              <span aria-hidden="true" className="absolute -bottom-0.5 start-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 scale-0 bg-nidam-green transition-transform duration-300 group-hover:scale-100 group-aria-[current=page]:scale-100 rtl:translate-x-1/2" />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher />
          <Link href="/contact" className={`whitespace-nowrap rounded-full bg-nidam-green-dark px-5 py-2.5 text-[0.95rem] font-medium text-white transition-[background-color,transform] duration-200 hover:bg-nidam-green-darker active:scale-[0.97] focus-visible:ring-offset-2 ${focus}`}>
            {t('cta')}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? t('menu_close') : t('menu_open')}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`-me-2 flex h-11 w-11 items-center justify-center rounded-lg text-nidam-navy lg:hidden ${focus}`}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="flex max-h-[calc(100dvh-6rem)] flex-col overflow-y-auto border-t border-nidam-line px-4 pb-5 pt-3 lg:hidden">
          <nav aria-label={t('main_label')}>
            {NAV_LINKS.map(({ key, href }, i) => (
              <Link
                key={key}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(href)}
                style={{ '--fade-delay': `${i * 0.05}s` } as React.CSSProperties}
                className={`animate-fade-up block rounded-lg py-3 text-3xl font-semibold tracking-[-0.02em] text-nidam-navy aria-[current=page]:text-nidam-green-dark ${focus}`}
              >
                {t(key)}
              </Link>
            ))}
          </nav>
          <div className="animate-fade-up mt-5 flex items-center justify-between gap-4" style={{ '--fade-delay': '0.22s' } as React.CSSProperties}>
            <LanguageSwitcher />
            <Link href="/contact" onClick={() => setOpen(false)} className="rounded-full bg-nidam-green-dark px-5 py-3 text-[0.95rem] font-medium text-white">
              {t('cta')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
