import { z } from 'zod';

const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === '' ? undefined : value), schema.optional());

const siteSchema = z.object({
  url: z.preprocess(
    (value) => (value === '' ? undefined : value),
    z.url({ protocol: /^https?$/ }).default('http://localhost:3000')
  ),
  whatsappNumber: optional(z.string().regex(/^[1-9]\d{7,14}$/)),
  contactEmail: optional(z.email()),
  isLive: z.preprocess((value) => value === 'true', z.boolean()),
});

export type Site = z.infer<typeof siteSchema>;

export function readSite(env: Record<string, string | undefined>): Site {
  return siteSchema.parse({
    url: env.NEXT_PUBLIC_APP_URL,
    whatsappNumber: env.NEXT_PUBLIC_WHATSAPP_NUMBER,
    contactEmail: env.NEXT_PUBLIC_CONTACT_EMAIL,
    isLive: env.NEXT_PUBLIC_SITE_LIVE,
  });
}

/** Public, non-secret website settings. Search engines stay blocked until the Owner sets the site live. */
export const site = readSite(process.env);
