import { useTranslations } from 'next-intl';
import { EMAIL, PHONE_E164, SITE_URL } from '@/content/site';

/** Organization / LocalBusiness data that search engines read (Google business card, etc.). */
export default function StructuredData({ locale }: { locale: string }) {
  const t = useTranslations('meta');
  const data = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: 'NIDAM',
    url: `${SITE_URL}/${locale}`,
    logo: `${SITE_URL}/brand/Nidam-02.png`,
    image: `${SITE_URL}/og.png`,
    description: t('description'),
    email: EMAIL,
    telephone: PHONE_E164,
    address: { '@type': 'PostalAddress', addressLocality: 'Meknès', addressCountry: 'MA' },
    areaServed: { '@type': 'Country', name: 'Morocco' },
    knowsLanguage: ['fr', 'ar', 'en'],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
