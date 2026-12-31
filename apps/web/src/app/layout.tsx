import '@fontsource-variable/inter/wght.css';
import './globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { themeScript } from '@/components/theme-script';
import { site } from '@/lib/site';
import { en } from '@/messages/en';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${en.brand}: ${en.home.title}`, template: `%s | ${en.brand}` },
  description: en.home.intro,
  openGraph: { siteName: en.brand, type: 'website', locale: 'en' },
  robots: site.isLive ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#0b1730' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-50 rounded-md bg-white px-4 py-3 font-semibold text-brand-ink focus:not-sr-only focus:fixed focus:start-4 focus:top-4">
          {en.skip}
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
