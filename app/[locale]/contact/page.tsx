import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { MessageCircle, Phone, Mail, MapPin, BadgeCheck } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Reveal from '@/components/ui/Reveal';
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

  const row = 'flex items-center gap-3 rounded-[10px] p-3 text-nidam-navy transition-colors hover:bg-nidam-surface';
  const icon = 'flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-nidam-green-soft text-nidam-green-dark';

  return (
    <main id="main">
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

      <section aria-label={t('title')} className="bg-nidam-surface pb-20 pt-4 md:pb-28">
        <div className="mx-auto grid max-w-6xl items-start gap-6 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:px-8">
          <Reveal className="rounded-[12px] border border-nidam-line bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-6 text-xl font-bold text-nidam-navy">{t('form_title')}</h2>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="space-y-6">
            <div className="rounded-[12px] border border-nidam-line bg-white p-4 shadow-sm">
              <h2 className="px-3 pb-2 pt-2 text-sm font-semibold uppercase tracking-widest text-nidam-muted">{t('aside.title')}</h2>
              <a href={whatsappUrl(tWa('prefill'))} target="_blank" rel="noopener noreferrer" className={row}>
                <span className={icon}><MessageCircle size={20} aria-hidden="true" /></span>
                <span><span className="block font-semibold">{tWa('label')}</span><span className="text-sm text-nidam-muted">{t('aside.whatsapp_hint')}</span></span>
              </a>
              <a href={`tel:${PHONE_E164}`} className={row}>
                <span className={icon}><Phone size={20} aria-hidden="true" /></span>
                <span dir="ltr" className="font-semibold">{PHONE_DISPLAY}</span>
              </a>
              <a href={`mailto:${EMAIL}`} className={row}>
                <span className={icon}><Mail size={20} aria-hidden="true" /></span>
                <span dir="ltr" className="break-all font-semibold">{EMAIL}</span>
              </a>
              <div className={row}>
                <span className={icon}><MapPin size={20} aria-hidden="true" /></span>
                <span className="font-semibold">{tFooter('location')}</span>
              </div>
            </div>

            <div className="rounded-[12px] bg-nidam-navy p-6 text-white">
              <h2 className="font-bold">{t('aside.promise_title')}</h2>
              <ul className="mt-4 space-y-3">
                {promises.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-white/85">
                    <BadgeCheck size={18} className="mt-0.5 shrink-0 text-nidam-green" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
