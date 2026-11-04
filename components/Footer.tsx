import { useTranslations } from 'next-intl';
import { MapPin, MessageCircle, Mail, Phone } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import ZelligePattern from '@/components/ui/ZelligePattern';
import { Link } from '@/lib/navigation';
import { EMAIL, PHONE_DISPLAY, PHONE_E164, whatsappUrl } from '@/content/site';

// Light footer: the logo's navy wordmark needs a light background (no white logo version yet).
export default function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tWa = useTranslations('whatsapp');

  const heading = 'mb-4 text-xs font-semibold uppercase tracking-widest text-nidam-muted';
  const link = 'text-sm text-nidam-navy transition-colors hover:text-nidam-green-dark';

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-nidam-line bg-white">
      <ZelligePattern id="footer" color="rgb(21 54 84)" opacity={0.035} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" aria-label={tNav('home_aria')} className="w-fit">
              <Logo className="h-9" />
            </Link>
            <p className="max-w-[240px] text-sm leading-relaxed text-nidam-muted">{t('tagline')}</p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className={heading}>{t('nav_title')}</h3>
            <ul className="flex flex-col gap-2">
              {([['solutions', '/services'], ['projects', '/projects'], ['about', '/about']] as const).map(([key, href]) => (
                <li key={key}>
                  <Link href={href} className={link}>{tNav(key)}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className={heading}>{t('services_title')}</h3>
            <ul className="flex flex-col gap-2">
              {(['service1', 'service2', 'service3'] as const).map((key) => (
                <li key={key} className="text-sm text-nidam-navy">{t(key)}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={heading}>{t('contact_title')}</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={whatsappUrl(tWa('prefill'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 ${link}`}
                >
                  <MessageCircle size={15} className="shrink-0 text-nidam-green" aria-hidden="true" />
                  {tWa('label')}
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_E164}`} className={`flex items-center gap-2 ${link}`}>
                  <Phone size={15} className="shrink-0 text-nidam-green" aria-hidden="true" />
                  <span dir="ltr">{PHONE_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} aria-label={`${t('email_aria')}: ${EMAIL}`} className={`flex items-center gap-2 ${link}`}>
                  <Mail size={15} className="shrink-0 text-nidam-green" aria-hidden="true" />
                  <span dir="ltr">{EMAIL}</span>
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-nidam-navy">
                <MapPin size={15} className="shrink-0 text-nidam-green" aria-hidden="true" />
                {t('location')}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-nidam-line pt-6 sm:flex-row">
          <p className="text-sm text-nidam-muted">
            © <span className="ltr-numbers">{new Date().getFullYear()}</span> NIDAM
          </p>
          <nav aria-label={t('nav_title')} className="flex gap-4 text-sm text-nidam-muted">
            <Link href="/legal/notice" className="transition-colors hover:text-nidam-navy">{t('legal_notice')}</Link>
            <Link href="/legal/privacy" className="transition-colors hover:text-nidam-navy">{t('legal_privacy')}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
