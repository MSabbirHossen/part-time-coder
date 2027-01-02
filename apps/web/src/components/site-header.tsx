'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { en } from '@/messages/en';
import { ButtonLink } from './button-link';

const links = [
  { href: '/services', label: en.nav.services },
  { href: '/products', label: en.nav.products },
  { href: '/about', label: en.nav.about },
  { href: '/contact', label: en.nav.contact },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const Icon = open ? X : Menu;

  return (
    <header
      className="on-brand sticky top-0 z-40 border-b border-white/10 bg-brand text-white"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="shell flex min-h-18 items-center justify-between gap-4">
        <Link href="/" onClick={() => setOpen(false)} className="py-3 text-lg font-bold tracking-tight">
          {en.brand}
        </Link>
        <nav aria-label={en.nav.label} className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href) ? 'page' : undefined}
              className="inline-flex min-h-11 items-center px-3 underline-offset-8 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-2"
            >
              {link.label}
            </Link>
          ))}
          <ButtonLink href="/get-quote" variant="onBrand" className="ms-3 min-h-11">
            {en.cta.quote}
          </ButtonLink>
        </nav>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? en.nav.close : en.nav.open}
          onClick={() => setOpen(!open)}
          className="-me-2 inline-flex size-11 items-center justify-center md:hidden"
        >
          <Icon aria-hidden size={24} />
        </button>
      </div>
      <nav
        id="mobile-menu"
        aria-label={en.nav.label}
        hidden={!open}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 pb-6 md:hidden"
      >
        <ul className="shell">
          {links.map((link) => (
            <li key={link.href} className="border-b border-white/10">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(link.href) ? 'page' : undefined}
                className="flex min-h-14 items-center text-lg font-medium aria-[current=page]:underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-5">
            <ButtonLink href="/get-quote" variant="onBrand" className="w-full" onClick={() => setOpen(false)}>
              {en.cta.quote}
            </ButtonLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
