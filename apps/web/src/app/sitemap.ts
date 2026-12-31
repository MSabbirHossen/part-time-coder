import type { MetadataRoute } from 'next';
import { privacy, terms } from '@/content/legal';
import { services } from '@/content/services';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.isLive) return [];
  const paths = ['/', '/services', ...services.map(({ slug }) => `/services/${slug}`), '/products', '/about', '/contact', '/get-quote'];
  if (privacy.approved) paths.push('/privacy');
  if (terms.approved) paths.push('/terms');
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
