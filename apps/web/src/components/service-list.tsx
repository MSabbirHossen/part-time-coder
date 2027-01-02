import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { Service } from '@/content/services';

export function ServiceList({ services, level = 'h3' }: { services: Service[]; level?: 'h2' | 'h3' }) {
  const Heading = level;
  return (
    <ul className="border-t border-border-strong">
      {services.map((service) => (
        <li key={service.slug} className="group relative border-b border-border">
          <div className="grid gap-2 py-7 pe-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10">
            <Heading className="text-2xl font-bold tracking-tight">
              <Link href={`/services/${service.slug}`} className="underline-offset-4 group-hover:underline after:absolute after:inset-0">
                {service.title}
              </Link>
            </Heading>
            <p className="text-lg text-muted">{service.summary}</p>
          </div>
          <ArrowRight aria-hidden size={22} className="absolute end-1 top-8 text-link transition-transform duration-150 group-hover:translate-x-1" />
        </li>
      ))}
    </ul>
  );
}
