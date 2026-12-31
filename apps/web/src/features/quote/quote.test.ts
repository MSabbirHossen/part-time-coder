import { describe, expect, it } from 'vitest';
import { emailLink, quoteMessage, validateQuote, whatsappLink, type QuoteAnswers } from './quote';

const answers: QuoteAnswers = {
  name: '  Amina ',
  service: 'Websites',
  details: 'A school website & contact page?\nNeeds #Bangla: স্কুল',
  budget: '',
  timeline: 'March',
};

describe('quote form', () => {
  it('accepts complete answers', () => {
    expect(validateQuote(answers)).toEqual({});
  });

  it('rejects blank names and descriptions that are too short', () => {
    expect(Object.keys(validateQuote({ ...answers, name: '   ', details: 'site' }))).toEqual(['name', 'details']);
  });

  it('writes a readable message and leaves out unanswered questions', () => {
    const message = quoteMessage(answers);
    expect(message).toContain('Name: Amina\nService: Websites');
    expect(message).toContain('Timeline: March');
    expect(message).not.toContain('Budget');
  });

  it('keeps every character intact, so answers cannot add link parameters', () => {
    const message = quoteMessage({ ...answers, details: 'Shop & delivery&phone=999#x with স্কুল' });
    const whatsapp = new URL(whatsappLink('15550100000', message));
    expect(whatsapp.pathname).toBe('/15550100000');
    expect([...whatsapp.searchParams.keys()]).toEqual(['text']);
    expect(whatsapp.searchParams.get('text')).toBe(message);
    expect([...new URL(emailLink('hello@example.com', message)).searchParams.keys()]).toEqual(['subject', 'body']);
  });
});
