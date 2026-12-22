import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/lib/navigation';
import { EMAIL, PHONE_DISPLAY, PHONE_E164, whatsappUrl } from '@/content/site';

/** Light footer that signs the page with the full logo, edge to edge. */
export default function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tWa = useTranslations('whatsapp');

  const heading = 'mb-4 text-sm text-nidam-muted';
  const link = 'inline-block py-1 text-lg text-nidam-navy underline-offset-4 transition-colors hover:text-nidam-green-dark hover:underline';

  return (
    <footer id="contact" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-6 md:pt-24 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1.2fr]">
          <p className="max-w-[24ch] text-2xl font-medium leading-snug tracking-[-0.015em] text-nidam-navy">{t('tagline')}</p>
          <nav aria-label={t('nav_title')}>
            <h2 className={heading}>{t('nav_title')}</h2>
            <ul>
              {([['solutions', '/services'], ['projects', '/projects'], ['about', '/about'], ['contact', '/contact']] as const).map(([key, href]) => (
                <li key={key}><Link href={href} className={link}>{tNav(key)}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className={heading}>{t('services_title')}</h2>
            <ul>
              {(['service1', 'service2', 'service3', 'service4'] as const).map((key) => (
                <li key={key} className="py-1 text-lg text-nidam-navy">{t(key)}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>{t('contact_title')}</h2>
            <ul>
              <li><a href={whatsappUrl(tWa('prefill'))} target="_blank" rel="noopener noreferrer" className={link}>{tWa('label')}</a></li>
              <li><a href={`tel:${PHONE_E164}`} className={link}><span dir="ltr">{PHONE_DISPLAY}</span></a></li>
              <li><a href={`mailto:${EMAIL}`} aria-label={`${t('email_aria')}: ${EMAIL}`} className={link}><span dir="ltr">{EMAIL}</span></a></li>
              <li className="py-1 text-lg text-nidam-navy">{t('location')}</li>
            </ul>
          </div>
        </div>

        <Image src="/brand/Nidam-02.png" alt="NIDAM" width={2016} height={534} sizes="(min-width: 1280px) 1216px, 92vw" className="mt-16 h-auto w-full md:mt-24" />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pe-16 text-sm text-nidam-muted sm:pe-20 xl:pe-0">
          <p>© <span className="ltr-numbers">{new Date().getFullYear()}</span> NIDAM</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/legal/notice" className="transition-colors hover:text-nidam-navy">{t('legal_notice')}</Link></li>
            <li><Link href="/legal/privacy" className="transition-colors hover:text-nidam-navy">{t('legal_privacy')}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
