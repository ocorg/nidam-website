import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import ContactForm from '@/components/ContactForm';
import { EMAIL, PHONE_DISPLAY, PHONE_E164, whatsappUrl } from '@/content/site';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = async ({ params }: { params: Promise<{ locale: string }> }) =>
  pageMetadata((await params).locale, 'contact', '/contact');

export default function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('contact');
  const tWa = useTranslations('whatsapp');
  const tFooter = useTranslations('footer');
  const promises = t.raw('aside.promises') as string[];

  const row = 'flex items-center gap-4 py-2.5 text-lg text-nidam-navy';
  const link = `${row} rounded-lg underline-offset-4 transition-colors hover:text-nidam-green-dark hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green`;
  const icon = 'shrink-0 text-nidam-green-dark';

  return (
    <main id="main">
      <PageHeader title={t('title')} subtitle={t('subtitle')} overlap />

      <section aria-label={t('title')} className="bg-nidam-surface pb-20 md:pb-32">
        <div className="relative z-10 mx-auto grid max-w-7xl items-start gap-12 px-3 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:gap-16 lg:px-8">
          <div className="-mt-28 rounded-[12px] bg-white p-5 shadow-[0_40px_90px_-40px_rgb(7_22_38/0.45)] sm:p-10 md:-mt-36">
            <h2 className="mb-8 text-2xl font-semibold tracking-[-0.02em] text-nidam-navy sm:text-3xl">{t('form_title')}</h2>
            <ContactForm />
          </div>

          <div className="space-y-14 px-2 sm:px-0 lg:pt-14">
            <div>
              <h2 className="mb-5 text-2xl font-semibold tracking-[-0.02em] text-nidam-navy">{t('aside.promise_title')}</h2>
              <ol className="space-y-7 ps-10">
                {promises.map((p) => (
                  <li key={p} className="group relative max-w-[38ch] text-lg leading-relaxed text-nidam-navy">
                    <span aria-hidden="true" className="absolute -bottom-10 -start-[31px] top-4 w-0.5 bg-nidam-green group-last:hidden" />
                    <span aria-hidden="true" className="absolute -start-[37px] top-[9px] h-3.5 w-3.5 rotate-45 bg-nidam-green ring-4 ring-nidam-surface" />
                    {p}
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="mb-3 text-2xl font-semibold tracking-[-0.02em] text-nidam-navy">{t('aside.title')}</h2>
              <a href={whatsappUrl(tWa('prefill'))} target="_blank" rel="noopener noreferrer" className={link}>
                <MessageCircle size={22} aria-hidden="true" className={icon} />
                <span>{tWa('label')} <span className="block text-base text-nidam-muted">{t('aside.whatsapp_hint')}</span></span>
              </a>
              <a href={`tel:${PHONE_E164}`} className={link}><Phone size={22} aria-hidden="true" className={icon} /><span dir="ltr">{PHONE_DISPLAY}</span></a>
              <a href={`mailto:${EMAIL}`} className={link}><Mail size={22} aria-hidden="true" className={icon} /><span dir="ltr" className="break-all">{EMAIL}</span></a>
              <p className={row}><MapPin size={22} aria-hidden="true" className={icon} />{tFooter('location')}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
