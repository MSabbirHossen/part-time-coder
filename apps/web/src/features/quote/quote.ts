import { en } from '@/messages/en';

export interface QuoteAnswers {
  name: string;
  service: string;
  details: string;
  budget: string;
  timeline: string;
}

export type QuoteErrors = Partial<Record<'name' | 'details', string>>;

export const LIMITS = { name: 80, details: 1200, budget: 80, timeline: 80, detailsMin: 20 } as const;

export function validateQuote(answers: QuoteAnswers): QuoteErrors {
  const errors: QuoteErrors = {};
  if (!answers.name.trim()) errors.name = en.quote.errors.name;
  if (answers.details.trim().length < LIMITS.detailsMin) errors.details = en.quote.errors.details;
  return errors;
}

export function quoteMessage(answers: QuoteAnswers): string {
  const labels = en.quote.message;
  const rows: [string, string][] = [
    [labels.name, answers.name],
    [labels.service, answers.service],
    [labels.details, answers.details],
    [labels.budget, answers.budget],
    [labels.timeline, answers.timeline],
  ];
  const lines = rows.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`);
  return [labels.greeting, '', ...lines].join('\n');
}

export const whatsappLink = (number: string, message: string) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const emailLink = (address: string, message: string) =>
  `mailto:${address}?subject=${encodeURIComponent(en.quote.title)}&body=${encodeURIComponent(message)}`;
