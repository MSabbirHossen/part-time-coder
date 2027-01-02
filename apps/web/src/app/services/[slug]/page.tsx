import { Check, Minus } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ButtonLink } from '@/components/button-link';
import { PageHeader } from '@/components/page-header';
import { ServiceList } from '@/components/service-list';
import { findService, services } from '@/content/services';
import { pageMetadata } from '@/lib/metadata';
import { en } from '@/messages/en';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findService((await params).slug);
  return service ? pageMetadata(service.title, service.summary, `/services/${service.slug}`) : {};
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  const lists = [
    { title: en.services.includes, items: service.includes, Icon: Check },
    { title: en.services.excludes, items: service.excludes, Icon: Minus },
  ];
  return (
    <>
      <PageHeader title={service.title} intro={service.summary} />
      <div className="shell pb-20">
        <ButtonLink href={`/get-quote?service=${service.slug}`}>{en.services.quote}</ButtonLink>
        <div className="mt-16 grid gap-12 lg:grid-cols-3">
          <section className="border-t-2 border-foreground pt-5">
            <h2 className="text-xl font-bold">{en.services.suits}</h2>
            <p className="mt-4 text-lg text-muted">{service.suits}</p>
          </section>
          {lists.map(({ title, items, Icon }) => (
            <section key={title} className="border-t-2 border-foreground pt-5">
              <h2 className="text-xl font-bold">{title}</h2>
              <ul className="mt-4 space-y-3">
                {items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Icon aria-hidden size={20} className="mt-0.5 shrink-0 text-link" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <section className="bg-surface-subtle">
        <div className="shell band">
          <h2 className="display mb-10">{en.services.others}</h2>
          <ServiceList services={services.filter((other) => other.slug !== service.slug)} />
        </div>
      </section>
    </>
  );
}
