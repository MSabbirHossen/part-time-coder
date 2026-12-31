'use client';

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { buttonStyles } from '@/components/button-link';
import { en } from '@/messages/en';
import { emailLink, LIMITS, quoteMessage, validateQuote, whatsappLink, type QuoteAnswers, type QuoteErrors } from './quote';

interface Props {
  serviceTitles: string[];
  initialService: string;
  whatsappNumber?: string;
  contactEmail?: string;
}

const t = en.quote;
const control =
  'mt-2 block w-full min-h-12 rounded-md border border-border-strong bg-surface px-3.5 py-2.5 text-base aria-[invalid=true]:border-2 aria-[invalid=true]:border-danger';

function Field({ id, label, note, hint, error, children }: { id: string; label: string; note: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label} <span className="font-normal text-muted">{note}</span>
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function QuoteForm({ serviceTitles, initialService, whatsappNumber, contactEmail }: Props) {
  const [answers, setAnswers] = useState<QuoteAnswers>({ name: '', service: initialService, details: '', budget: '', timeline: '' });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [ready, setReady] = useState<{ href: string; message: string } | null>(null);
  const [copy, setCopy] = useState<string>(t.copy);
  const summary = useRef<HTMLDivElement>(null);
  const readyHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (ready) readyHeading.current?.focus();
  }, [ready]);
  useEffect(() => {
    if (Object.keys(errors).length) summary.current?.focus();
  }, [errors]);

  const field = (key: keyof QuoteAnswers) => ({
    id: key,
    name: key,
    value: answers[key],
    onChange: (event: { target: { value: string } }) => setAnswers({ ...answers, [key]: event.target.value }),
    className: control,
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateQuote(answers);
    setErrors(found);
    if (Object.keys(found).length) return;
    const message = quoteMessage(answers);
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const byEmail = !whatsappNumber || submitter?.value === 'email';
    const href = byEmail && contactEmail ? emailLink(contactEmail, message) : whatsappLink(whatsappNumber ?? '', message);
    if (href.startsWith('mailto:')) window.location.href = href;
    else window.open(href, '_blank', 'noopener,noreferrer');
    setCopy(t.copy);
    setReady({ href, message });
  }

  if (ready) {
    return (
      <section>
        <h2 ref={readyHeading} tabIndex={-1} className="text-3xl font-bold tracking-tight outline-none">
          {t.readyTitle}
        </h2>
        <p className="mt-3 text-lg text-muted">{t.readyBody}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={ready.href} target="_blank" rel="noopener noreferrer" className={`${buttonStyles.base} ${buttonStyles.primary}`}>
            {t.reopen}
          </a>
          <button
            type="button"
            className={`${buttonStyles.base} ${buttonStyles.secondary}`}
            onClick={() =>
              navigator.clipboard
                .writeText(ready.message)
                .then(() => setCopy(t.copied))
                .catch(() => setCopy(t.copyFailed))
            }
          >
            <span aria-live="polite">{copy}</span>
          </button>
          <button type="button" className={`${buttonStyles.base} ${buttonStyles.secondary}`} onClick={() => setReady(null)}>
            {t.edit}
          </button>
        </div>
        <p className="mt-8 rounded-md border border-border bg-surface p-5 whitespace-pre-wrap [overflow-wrap:anywhere]">{ready.message}</p>
      </section>
    );
  }

  const problems = Object.entries(errors);
  return (
    <form onSubmit={submit} noValidate className="space-y-7">
      {problems.length > 0 && (
        <div ref={summary} tabIndex={-1} role="alert" className="rounded-md border-2 border-danger p-5 outline-none">
          <p className="font-semibold">{t.errors.summary}</p>
          <ul className="mt-2 list-disc ps-5">
            {problems.map(([key, message]) => (
              <li key={key}>
                <a href={`#${key}`} className="text-danger underline underline-offset-4">
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Field id="name" label={t.name} note={`(${t.required.toLowerCase()})`} error={errors.name}>
        <input {...field('name')} type="text" autoComplete="name" required maxLength={LIMITS.name} aria-invalid={!!errors.name} aria-describedby={errors.name && 'name-error'} />
      </Field>
      <Field id="service" label={t.service} note={t.optional}>
        <select {...field('service')}>
          <option value="">{t.unsure}</option>
          {serviceTitles.map((title) => (
            <option key={title}>{title}</option>
          ))}
        </select>
      </Field>
      <Field id="details" label={t.details} note={`(${t.required.toLowerCase()})`} hint={t.detailsHint} error={errors.details}>
        <textarea
          {...field('details')}
          rows={6}
          required
          maxLength={LIMITS.details}
          aria-invalid={!!errors.details}
          aria-describedby={errors.details ? 'details-hint details-error' : 'details-hint'}
        />
      </Field>
      <div className="grid gap-7 sm:grid-cols-2">
        <Field id="budget" label={t.budget} note={t.optional}>
          <input {...field('budget')} type="text" maxLength={LIMITS.budget} />
        </Field>
        <Field id="timeline" label={t.timeline} note={t.optional}>
          <input {...field('timeline')} type="text" maxLength={LIMITS.timeline} />
        </Field>
      </div>
      <div className="flex flex-wrap gap-3">
        {whatsappNumber && (
          <button type="submit" value="whatsapp" className={`${buttonStyles.base} ${buttonStyles.primary}`}>
            {t.whatsapp}
          </button>
        )}
        {contactEmail && (
          <button type="submit" value="email" className={`${buttonStyles.base} ${whatsappNumber ? buttonStyles.secondary : buttonStyles.primary}`}>
            {t.email}
          </button>
        )}
      </div>
    </form>
  );
}
