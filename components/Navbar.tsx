'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { Link, usePathname } from '@/lib/navigation';

// Pages use the locale-aware Link; "#contact" stays a plain anchor to the footer of the current page
// until the contact page exists (Phase 3).
const NAV_LINKS = [
  { key: 'solutions', href: '/services' },
  { key: 'projects',  href: '/projects' },
  { key: 'about',     href: '/about'    },
  { key: 'contact',   href: '#contact'  },
] as const;

function NavLink({ href, className, onClick, children }: { href: string; className: string; onClick?: () => void; children: React.ReactNode }) {
  const pathname = usePathname();
  if (href.startsWith('#')) return <a href={href} className={className} onClick={onClick}>{children}</a>;
  const current = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link href={href} className={className} onClick={onClick} aria-current={current ? 'page' : undefined}>
      {children}
    </Link>
  );
}

// Temporary target for "Request a quote" until the contact page exists (Phase 3).
const QUOTE_HREF = '#contact';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = useTranslations('nav');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const glass = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-200 ${
        glass
          ? 'border-nidam-line/70 bg-white/75 shadow-sm shadow-nidam-navy/5 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-20 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          aria-label={t('home_aria')}
          className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green"
        >
          <Logo className="h-8 md:h-9" priority />
        </Link>

        {/* Desktop links */}
        <nav aria-label={t('main_label')} className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map(({ key, href }) => (
            <NavLink
              key={key}
              href={href}
              className="group relative text-sm font-medium text-nidam-muted transition-colors duration-200 hover:text-nidam-navy aria-[current=page]:text-nidam-navy"
            >
              {t(key)}
              <span className="absolute -bottom-1 start-0 h-0.5 w-0 rounded-full bg-nidam-green transition-all duration-200 group-hover:w-full group-aria-[current=page]:w-full" />
            </NavLink>
          ))}
        </nav>

        {/* Desktop: language + CTA */}
        <div className="hidden items-center gap-5 lg:flex">
          <LanguageSwitcher />
          <a
            href={QUOTE_HREF}
            className="whitespace-nowrap rounded-full bg-nidam-green-dark px-5 py-2.5 text-sm font-semibold text-white
                       transition-all duration-200 hover:bg-nidam-green-darker active:scale-[0.97]
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green focus-visible:ring-offset-2"
          >
            {t('cta')}
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? t('menu_close') : t('menu_open')}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="rounded-lg p-2 text-nidam-navy transition-colors hover:bg-nidam-green-soft lg:hidden
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div id="mobile-menu" className="border-t border-nidam-line/70 lg:hidden">
          <nav aria-label={t('main_label')} className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {NAV_LINKS.map(({ key, href }) => (
              <NavLink
                key={key}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-medium text-nidam-navy transition-colors hover:bg-nidam-green-soft aria-[current=page]:bg-nidam-green-soft"
              >
                {t(key)}
              </NavLink>
            ))}
            <div className="mt-2 flex flex-col gap-4 border-t border-nidam-line pt-4">
              <LanguageSwitcher className="px-1" />
              <a
                href={QUOTE_HREF}
                onClick={() => setMenuOpen(false)}
                className="block w-full rounded-full bg-nidam-green-dark px-5 py-3 text-center text-sm font-semibold text-white
                           transition-colors hover:bg-nidam-green-darker"
              >
                {t('cta')}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
