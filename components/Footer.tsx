import { useTranslations } from 'next-intl';
import { MapPin, MessageCircle, Mail } from 'lucide-react';
import NiDamIcon from '@/components/ui/NiDamIcon';
import ZelligePattern from '@/components/ui/ZelligePattern';
import { WHATSAPP_URL, EMAIL, LOCATION } from '@/lib/constants';

export default function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');

  return (
    <footer id="contact" className="relative bg-[#0F1A2E] text-white overflow-hidden">
      <ZelligePattern id="footer" color="white" opacity={0.03} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Four-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Column 1 — Brand */}
          <div className="flex flex-col gap-4">
            <a href="#" className="flex items-center gap-2.5 group" aria-label="NiDam">
              <NiDamIcon size={36} />
              <span className="font-bold text-xl tracking-tight">NiDam</span>
            </a>
            <p className="text-sm text-gray-400 leading-relaxed max-w-[220px]">
              {t('tagline')}
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <MapPin size={14} className="text-[#09B43A] flex-shrink-0" aria-hidden="true" />
              <span>{LOCATION}</span>
            </div>
          </div>

          {/* Column 2 — Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
              {t('nav_title')}
            </h3>
            <ul className="flex flex-col gap-2">
              {(['services', 'projects', 'pricing', 'about'] as const).map((key) => (
                <li key={key}>
                  <a
                    href={`#${key}`}
                    className="text-sm text-gray-300 hover:text-[#09B43A] transition-colors"
                  >
                    {tNav(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
              {t('services_title')}
            </h3>
            <ul className="flex flex-col gap-2">
              {(['service1', 'service2', 'service3'] as const).map((key) => (
                <li key={key}>
                  <span className="text-sm text-gray-300">{t(key)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
              {t('contact_title')}
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contacter sur WhatsApp"
                  className="flex items-center gap-2 text-sm text-gray-300 hover:text-[#09B43A] transition-colors"
                >
                  <MessageCircle size={15} className="text-[#09B43A] flex-shrink-0" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  aria-label={`Envoyer un email à ${EMAIL}`}
                  className="flex items-center gap-2 text-sm text-gray-300 hover:text-[#09B43A] transition-colors"
                >
                  <Mail size={15} className="text-[#09B43A] flex-shrink-0" aria-hidden="true" />
                  {EMAIL}
                </a>
              </li>
              <li>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <MapPin size={15} className="text-[#09B43A] flex-shrink-0" aria-hidden="true" />
                  {LOCATION}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 rtl:sm:flex-row-reverse">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} NiDam
          </p>
          <p className="text-sm text-gray-400">
            {t('legal')}
          </p>
        </div>
      </div>
    </footer>
  );
}
