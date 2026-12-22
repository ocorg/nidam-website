'use server';

import { createHash } from 'node:crypto';
import { headers } from 'next/headers';
import { db } from '@/lib/db';
import { notifyNewLead } from '@/lib/notify';
import { leadSchema, fieldErrors, normalizePhone } from '@/lib/validation';

// Why a result object instead of `throw`: in production Next.js hides the message of errors thrown
// by Server Actions, so the form could not tell "too many requests" from "server down".
// The form shows the matching translated toast for each code.
export type SubmitLeadResult =
  | { status: 'success'; data: { id: number } }
  | { status: 'error'; code: 'invalid'; fields: Record<string, string> }
  | { status: 'error'; code: 'rate_limited' | 'server' };

const MAX_PER_IP_10_MIN = 3;
const MAX_PER_PHONE_DAY = 3;

export async function submitLead(input: unknown): Promise<SubmitLeadResult> {
  const parsed = leadSchema.safeParse(input);
  if (!parsed.success) return { status: 'error', code: 'invalid', fields: fieldErrors(parsed.error) };
  const lead = { ...parsed.data, phone: normalizePhone(parsed.data.phone) };

  // Honeypot filled → a bot. Answer "success" so it learns nothing, store nothing.
  if (lead.website) return { status: 'success', data: { id: 0 } };

  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown';
  const ipHash = createHash('sha256').update(ip).digest('hex'); // never store the raw IP

  try {
    const sql = db();

    const [{ by_ip, by_phone }] = (await sql`
      select
        count(*) filter (where ip_hash = ${ipHash} and created_at > now() - interval '10 minutes')::int as by_ip,
        count(*) filter (where phone = ${lead.phone} and created_at > now() - interval '1 day')::int as by_phone
      from leads
      where created_at > now() - interval '1 day'
    `) as { by_ip: number; by_phone: number }[];
    if (by_ip >= MAX_PER_IP_10_MIN || by_phone >= MAX_PER_PHONE_DAY) return { status: 'error', code: 'rate_limited' };

    const [{ id }] = (await sql`
      insert into leads (full_name, organization, org_type, phone, email, current_tools, message, preferred_lang, consent, ip_hash)
      values (${lead.fullName}, ${lead.organization || null}, ${lead.orgType}, ${lead.phone}, ${lead.email || null},
              ${lead.currentTools}, ${lead.message}, ${lead.preferredLang}, true, ${ipHash})
      returning id
    `) as { id: number }[];

    const notified = await notifyNewLead(lead, id);
    if (notified) await sql`update leads set notified_at = now() where id = ${id}`;

    return { status: 'success', data: { id } };
  } catch (err) {
    console.error('[submitLead] failed:', err);
    return { status: 'error', code: 'server' };
  }
}
