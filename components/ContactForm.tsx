'use client';

import { useRef, useState, useTransition } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { Loader2, Send } from 'lucide-react';
import { submitLead } from '@/app/actions/submit-lead';
import { Link } from '@/lib/navigation';
import { leadSchema, fieldErrors, ORG_TYPES, CURRENT_TOOLS, type LeadInput } from '@/lib/validation';

type Values = Omit<LeadInput, 'preferredLang' | 'consent'> & { consent: boolean };

const EMPTY: Values = {
  fullName: '', organization: '', orgType: '' as Values['orgType'], phone: '', email: '',
  currentTools: [], message: '', consent: false, website: '',
};

const input =
  'w-full scroll-mt-44 rounded-[8px] border border-nidam-navy/50 bg-white px-4 py-3 text-nidam-navy placeholder:text-nidam-muted transition-colors ' +
  'hover:border-nidam-navy focus:border-nidam-green-dark focus:outline-none focus:ring-4 focus:ring-nidam-green/20 ' +
  'aria-[invalid=true]:border-red-500 aria-[invalid=true]:ring-red-500/20 disabled:opacity-60';

export default function ContactForm() {
  const t = useTranslations('contact');
  const locale = useLocale() as LeadInput['preferredLang'];
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key as string]) setErrors((prev) => { const next = { ...prev }; delete next[key as string]; return next; });
  };

  const toggleTool = (tool: (typeof CURRENT_TOOLS)[number]) => {
    const tools = values.currentTools ?? [];
    // "none" excludes every other choice, and the other way round
    const next = tool === 'none'
      ? (tools.includes('none') ? [] : ['none' as const])
      : tools.includes(tool) ? tools.filter((x) => x !== tool) : [...tools.filter((x) => x !== 'none'), tool];
    set('currentTools', next);
  };

  const focusFirstError = (errs: Record<string, string>) => {
    const first = Object.keys(errs)[0];
    formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = { ...values, preferredLang: locale };

    // 1. Instant check in the browser
    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      focusFirstError(errs);
      toast.error(t('toast.invalid'));
      return;
    }

    // 2. Server: re-check, anti-spam, save, notify
    startTransition(async () => {
      try {
        const res = await submitLead(payload);
        if (res.status === 'success') {
          toast.success(t('toast.success_title'), { description: t('toast.success_desc') });
          setValues(EMPTY);
          setErrors({});
          return;
        }
        if (res.code === 'invalid') {
          setErrors(res.fields);
          focusFirstError(res.fields);
        }
        toast.error(t(`toast.${res.code}`)); // form data is kept so the visitor can retry
      } catch {
        toast.error(t('toast.server')); // network down, server unreachable…
      }
    });
  }

  const err = (field: string) =>
    errors[field] ? { 'aria-invalid': true as const, 'aria-describedby': `${field}-error` } : {};
  const errorText = (field: string) =>
    errors[field] ? <p id={`${field}-error`} className="mt-1.5 text-sm text-red-600">{t(`errors.${errors[field]}`)}</p> : null;
  // Side by side fields share three rows (label, input, error), so inputs line up even when one label wraps.
  const pair = 'grid gap-x-5 gap-y-7 sm:grid-cols-2 sm:gap-y-0';
  const cell = 'min-w-0 sm:row-span-3 sm:grid sm:grid-rows-subgrid';
  const label = (htmlFor: string, children: React.ReactNode, optional = false) => (
    <label htmlFor={htmlFor} className="mb-2 block self-end font-medium text-nidam-navy">
      {children}
      {optional ? <span className="ms-1 font-normal text-nidam-muted">({t('optional')})</span> : <span className="ms-0.5 text-red-600" aria-hidden="true">*</span>}
    </label>
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={pending}>
      <fieldset disabled={pending} className="space-y-7">
        <div className={pair}>
          <div className={cell}>
            {label('fullName', t('fields.fullName'))}
            <input id="fullName" name="fullName" autoComplete="name" required maxLength={80} value={values.fullName}
              onChange={(e) => set('fullName', e.target.value)} className={input} {...err('fullName')} />
            {errorText('fullName')}
          </div>
          <div className={cell}>
            {label('organization', t('fields.organization'), true)}
            <input id="organization" name="organization" autoComplete="organization" maxLength={120} value={values.organization}
              onChange={(e) => set('organization', e.target.value)} className={input} {...err('organization')} />
            {errorText('organization')}
          </div>
        </div>

        <div className={pair}>
          <div className={cell}>
            {label('orgType', t('fields.orgType'))}
            <select id="orgType" name="orgType" required value={values.orgType}
              onChange={(e) => set('orgType', e.target.value as Values['orgType'])} className={input} {...err('orgType')}>
              <option value="" disabled>{t('fields.orgType_placeholder')}</option>
              {ORG_TYPES.map((o) => <option key={o} value={o}>{t(`org_types.${o}`)}</option>)}
            </select>
            {errorText('orgType')}
          </div>
          <div className={cell}>
            {label('phone', t('fields.phone'))}
            <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required dir="ltr" placeholder="06 12 34 56 78"
              value={values.phone} onChange={(e) => set('phone', e.target.value)} className={`${input} rtl:text-end`} {...err('phone')} />
            {errorText('phone')}
          </div>
        </div>

        <div>
          {label('email', t('fields.email'), true)}
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" dir="ltr"
            value={values.email} onChange={(e) => set('email', e.target.value)} className={`${input} rtl:text-end`} {...err('email')} />
          {errorText('email')}
        </div>

        <fieldset>
          <legend className="mb-3 font-medium text-nidam-navy">
            {t('fields.currentTools')} <span className="font-normal text-nidam-muted">({t('optional')})</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {CURRENT_TOOLS.map((tool) => {
              const checked = values.currentTools?.includes(tool) ?? false;
              return (
                <label key={tool} className={`cursor-pointer select-none rounded-full border px-4 py-2.5 text-[0.95rem] font-medium transition-all duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-nidam-green ${
                  checked ? 'border-nidam-navy bg-nidam-navy text-white' : 'border-nidam-navy/30 bg-white text-nidam-navy hover:border-nidam-navy'}`}>
                  <input type="checkbox" name="currentTools" value={tool} checked={checked} onChange={() => toggleTool(tool)} className="sr-only" />
                  {t(`tools.${tool}`)}
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          {label('message', t('fields.message'))}
          <textarea id="message" name="message" required rows={5} maxLength={2000} placeholder={t('fields.message_placeholder')}
            value={values.message} onChange={(e) => set('message', e.target.value)} className={`${input} resize-y`} {...err('message')} />
          <div className="flex justify-between gap-4">
            {errorText('message')}
            <p className="ms-auto mt-1.5 text-xs text-nidam-muted ltr-numbers">{values.message.length}/2000</p>
          </div>
        </div>

        {/* Honeypot: invisible to people and screen readers */}
        <div aria-hidden="true" className="pointer-events-none absolute start-0 top-0 h-0 w-0 overflow-hidden opacity-0">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set('website', e.target.value)} />
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] leading-relaxed text-nidam-navy">
            <input type="checkbox" name="consent" checked={values.consent} onChange={(e) => set('consent', e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-nidam-line accent-nidam-green-dark" {...err('consent')} />
            <span>
              {t('fields.consent')}{' '}
              <Link href="/legal/privacy" target="_blank" className="font-medium text-nidam-green-dark underline underline-offset-2 hover:text-nidam-green-darker">{t('privacy_link')}</Link>
            </span>
          </label>
          {errorText('consent')}
        </div>

        <button type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-nidam-green-dark min-h-12 px-8 py-3.5 font-medium text-white
                     transition-all duration-200 hover:bg-nidam-green-darker active:scale-[0.97] disabled:cursor-wait disabled:opacity-70
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green focus-visible:ring-offset-2 sm:w-auto">
          {pending ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : <Send size={18} className="rtl:-scale-x-100" aria-hidden="true" />}
          {pending ? t('sending') : t('submit')}
        </button>
      </fieldset>
    </form>
  );
}
