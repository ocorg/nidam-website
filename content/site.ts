// Single source of truth for contact details and site-wide settings.
// Change a value here and it updates everywhere on the site.

export const SITE_URL = 'https://nidam-website.vercel.app';

export const PHONE_DISPLAY = '+212 6 00 63 14 63';
export const PHONE_E164 = '+212600631463';
export const WHATSAPP_NUMBER = '212600631463';

export const EMAIL = 'nidam.org@gmail.com';

/** WhatsApp link, optionally with a pre-filled message (see messages/*.json → whatsapp.prefill). */
export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
