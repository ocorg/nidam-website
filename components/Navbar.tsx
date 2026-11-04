'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/lib/navigation';
import type { Locale } from '@/lib/navigation';
import { Menu, X } from 'lucide-react';
import { WHATSAPP_URL } from '@/lib/constants';
import NiDamIcon from '@/components/ui/NiDamIcon';

const NAV_LINKS: { key: string; href: string }[] = [
  { key: 'services', href: '#services' },
  { key: 'projects', href: '#projects' },
  { key: 'pricing',  href: '#pricing'  },
  { key: 'about',    href: '#about'    },
  { key: 'contact',  href: '#contact'  },
];

const LOCALES: { code: Locale; label: string }[] = [
  { code: 'fr', label: 'FR'      },
  { code: 'en', label: 'EN'      },
  { code: 'ar', label: 'عربية'   },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const t        = useTranslations('nav');
  const locale   = useLocale();
  const pathname = usePathname();
  const router   = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function switchLocale(next: Locale) {
    router.replace(pathname, { locale: next });
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main bar */}
        <div className="flex items-center justify-between h-16 md:h-20 rtl:flex-row-reverse">

          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 flex-shrink-0 group"
            aria-label="NiDam — retour à l'accueil"
          >
            <NiDamIcon size={32} />
            <span className="font-bold text-xl text-[#1B2D4F] tracking-tight">
              NiDam
            </span>
          </a>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navigation principale">
            {NAV_LINKS.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                className="relative text-sm font-medium text-[#4A5568] hover:text-[#09B43A] transition-colors duration-200 group"
              >
                {t(key)}
                <span className="absolute -bottom-0.5 left-0 rtl:left-auto rtl:right-0 w-0 h-0.5 bg-[#09B43A] rounded-full transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop right: lang switcher + CTA */}
          <div className="hidden md:flex items-center gap-5 rtl:flex-row-reverse">
            {/* Language switcher */}
            <div className="flex items-center gap-1" dir="ltr" aria-label="Changer de langue">
              {LOCALES.map(({ code, label }, idx) => (
                <span key={code} className="flex items-center gap-1">
                  <button
                    onClick={() => switchLocale(code)}
                    aria-label={`Langue : ${code.toUpperCase()}`}
                    aria-current={locale === code ? 'true' : undefined}
                    className={`
                      text-sm px-1.5 py-0.5 rounded transition-colors duration-200
                      ${code === 'ar' ? 'font-arabic' : 'font-medium tracking-wide'}
                      ${locale === code
                        ? 'text-[#09B43A] font-semibold'
                        : 'text-[#4A5568] hover:text-[#1B2D4F]'}
                    `}
                  >
                    {label}
                  </button>
                  {idx < LOCALES.length - 1 && (
                    <span aria-hidden="true" className="text-[#E2E8F0] select-none">|</span>
                  )}
                </span>
              ))}
            </div>

            {/* CTA button */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Démarrer un projet sur WhatsApp"
              className="bg-[#09B43A] text-white rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-[#059429] transition-colors duration-200 whitespace-nowrap"
            >
              {t('cta')}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-[#1B2D4F] rounded-lg hover:bg-[#F0FBF3] transition-colors"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#E2E8F0] shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {/* Nav links */}
            {NAV_LINKS.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="py-3 px-2 text-sm font-medium text-[#4A5568] hover:text-[#09B43A] rounded-lg hover:bg-[#F0FBF3] transition-colors"
              >
                {t(key)}
              </a>
            ))}

            {/* Divider */}
            <div className="border-t border-[#E2E8F0] mt-2 pt-3">
              {/* Language switcher mobile */}
              <div
                className="flex items-center gap-1 px-2 mb-3"
                dir="ltr"
                aria-label="Changer de langue"
              >
                {LOCALES.map(({ code, label }, idx) => (
                  <span key={code} className="flex items-center gap-1">
                    <button
                      onClick={() => switchLocale(code)}
                      aria-label={`Langue : ${code.toUpperCase()}`}
                      className={`
                        text-sm px-2 py-1 rounded transition-colors
                        ${code === 'ar' ? 'font-arabic' : 'font-medium'}
                        ${locale === code
                          ? 'text-[#09B43A] font-semibold'
                          : 'text-[#4A5568]'}
                      `}
                    >
                      {label}
                    </button>
                    {idx < LOCALES.length - 1 && (
                      <span aria-hidden="true" className="text-[#E2E8F0]">|</span>
                    )}
                  </span>
                ))}
              </div>

              {/* CTA full-width */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Démarrer un projet sur WhatsApp"
                className="block w-full bg-[#09B43A] text-white rounded-full px-5 py-3 text-sm font-semibold text-center hover:bg-[#059429] transition-colors"
              >
                {t('cta')}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
