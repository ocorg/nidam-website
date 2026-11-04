import { useTranslations } from 'next-intl';
import { MessageCircle, FileText } from 'lucide-react';
import { Link } from '@/lib/navigation';
import Reveal from '@/components/ui/Reveal';
import ZelligePattern from '@/components/ui/ZelligePattern';
import { whatsappUrl } from '@/content/site';

export default function CTASection() {
  const t = useTranslations('cta_section');
  const tWa = useTranslations('whatsapp');
  const tNav = useTranslations('nav');

  return (
    <section className="relative overflow-hidden bg-nidam-navy py-24" aria-labelledby="cta-title">
      <ZelligePattern id="cta" color="white" opacity={0.04} />

      <Reveal className="relative z-10 mx-auto max-w-2xl px-4 text-center sm:px-6">
        <h2 id="cta-title" className="text-3xl font-bold leading-tight text-white md:text-4xl">{t('title')}</h2>
        <p className="mt-4 text-lg leading-relaxed text-white/75">{t('subtitle')}</p>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href={whatsappUrl(tWa('prefill'))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-nidam-navy
                       transition-colors duration-200 hover:bg-nidam-green-soft
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-nidam-navy"
          >
            <MessageCircle size={18} aria-hidden="true" />
            {t('whatsapp_cta')}
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-7 py-3.5 text-sm font-semibold text-white
                       transition-colors duration-200 hover:bg-white/10
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-nidam-navy"
          >
            <FileText size={18} aria-hidden="true" />
            {tNav('cta')}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
