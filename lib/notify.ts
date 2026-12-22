import 'server-only';
import type { Lead } from './validation';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Sends a new quote request to Oussama on Telegram.
 * Never throws: the lead is already saved, a failed notification must not fail the visitor's request.
 */
export async function notifyNewLead(lead: Lead, id: number) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.warn('[notifyNewLead] Telegram is not configured, skipping notification');
    return false;
  }

  const lines = [
    `<b>Nouvelle demande de devis #${id}</b>`,
    '',
    `<b>Nom :</b> ${esc(lead.fullName)}`,
    lead.organization ? `<b>Organisation :</b> ${esc(lead.organization)}` : null,
    `<b>Type :</b> ${esc(lead.orgType)}`,
    `<b>Téléphone :</b> ${esc(lead.phone)}`,
    lead.email ? `<b>Email :</b> ${esc(lead.email)}` : null,
    lead.currentTools.length ? `<b>Outils actuels :</b> ${esc(lead.currentTools.join(', '))}` : null,
    `<b>Langue :</b> ${lead.preferredLang.toUpperCase()}`,
    '',
    esc(lead.message),
  ].filter((l) => l !== null);

  // WhatsApp shortcut to answer straight away (Moroccan 06… numbers become 2126…)
  const digits = lead.phone.replace(/^\+/, '').replace(/^0/, '212');
  const replyMarkup = { inline_keyboard: [[{ text: 'Répondre sur WhatsApp', url: `https://wa.me/${digits}` }]] };

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: lines.join('\n'), parse_mode: 'HTML', reply_markup: replyMarkup }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error('[notifyNewLead] Telegram answered', res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error('[notifyNewLead] Telegram request failed:', err);
    return false;
  }
}
