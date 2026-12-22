import { z } from 'zod';

// One schema for the contact form, used by the browser (instant feedback) and the server (real check).
// Error messages are translation keys under contact.errors.* (see messages/*.json).

export const ORG_TYPES = ['commerce', 'sme', 'association', 'agency', 'other'] as const;
export const CURRENT_TOOLS = ['paper', 'excel', 'whatsapp', 'software', 'none'] as const;
export const LANGS = ['fr', 'en', 'ar'] as const;

/** Keeps digits and a leading "+"; "00" prefix becomes "+". */
export function normalizePhone(raw: string) {
  const cleaned = raw.replace(/[\s.\-()]/g, '');
  return cleaned.startsWith('00') ? `+${cleaned.slice(2)}` : cleaned;
}

/** Moroccan (06 12 34 56 78, +212 6…) or international (+33 6…) number. */
function isValidPhone(raw: string) {
  const p = normalizePhone(raw);
  if (/^0[5-7]\d{8}$/.test(p)) return true; // Moroccan local format
  if (/^\+212[5-7]\d{8}$/.test(p)) return true; // Moroccan international format
  return /^\+[1-9]\d{7,14}$/.test(p); // any other country, E.164
}

export const leadSchema = z.object({
  fullName: z.string().trim().min(2, 'name').max(80, 'name'),
  organization: z.string().trim().max(120, 'organization').optional().or(z.literal('')),
  orgType: z.enum(ORG_TYPES, { message: 'orgType' }),
  phone: z.string().trim().refine(isValidPhone, 'phone'),
  email: z.union([z.literal(''), z.string().trim().email('email')]).optional(),
  currentTools: z.array(z.enum(CURRENT_TOOLS)).max(CURRENT_TOOLS.length).default([]),
  message: z.string().trim().min(10, 'message').max(2000, 'message'),
  preferredLang: z.enum(LANGS),
  consent: z.literal(true, { message: 'consent' }),
  // Honeypot: hidden from people, bots fill it. Checked on the server.
  website: z.string().max(200).optional(),
});

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;

/** First error key per field, e.g. { phone: 'phone' }. */
export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? 'form');
    if (!out[field]) out[field] = issue.message in ERROR_KEYS ? issue.message : field;
  }
  return out;
}

const ERROR_KEYS = { name: 1, organization: 1, orgType: 1, phone: 1, email: 1, message: 1, consent: 1 } as const;
