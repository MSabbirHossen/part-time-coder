import Link from 'next/link';
import { en } from '@/messages/en';
import { ThemeSelect } from './theme-select';

const links = [
  { href: '/services', label: en.nav.services },
  { href: '/products', label: en.nav.products },
  { href: '/about', label: en.nav.about },
  { href: '/contact', label: en.nav.contact },
  { href: '/privacy', label: en.legal.privacy },
  { href: '/terms', label: en.legal.terms },
];

export function SiteFooter() {
  return (
    <footer className="on-brand border-t border-white/10 bg-brand text-white">
      <div className="shell flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-lg font-bold tracking-tight">{en.brand}</p>
          <p className="mt-1 text-slate-300">{en.footer.about}</p>
        </div>
        <nav aria-label={en.footer.label}>
          <ul className="grid grid-cols-2 gap-x-10 sm:grid-cols-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeSelect />
      </div>
    </footer>
  );
}
