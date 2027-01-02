import { describe, expect, it } from 'vitest';
import { readSite } from './site';

describe('website settings', () => {
  it('stays hidden from search engines and works without contact details by default', () => {
    expect(readSite({})).toEqual({ url: 'http://localhost:3000', whatsappNumber: undefined, contactEmail: undefined, isLive: false });
    expect(readSite({ NEXT_PUBLIC_SITE_LIVE: 'yes', NEXT_PUBLIC_WHATSAPP_NUMBER: '' }).isLive).toBe(false);
  });

  it('goes live only when set to true', () => {
    expect(readSite({ NEXT_PUBLIC_SITE_LIVE: 'true' }).isLive).toBe(true);
  });

  it.each([
    { NEXT_PUBLIC_WHATSAPP_NUMBER: '+1 555 010' },
    { NEXT_PUBLIC_CONTACT_EMAIL: 'not-an-email' },
    { NEXT_PUBLIC_APP_URL: 'javascript:alert(1)' },
  ])('rejects a bad value: %o', (env) => {
    expect(() => readSite(env)).toThrow();
  });
});
