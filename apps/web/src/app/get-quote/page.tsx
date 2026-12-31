import { PageHeader } from '@/components/page-header';
import { findService, services } from '@/content/services';
import { QuoteForm } from '@/features/quote/quote-form';
import { pageMetadata } from '@/lib/metadata';
import { site } from '@/lib/site';
import { en } from '@/messages/en';

export const metadata = pageMetadata(en.quote.title, en.quote.intro, '/get-quote');

type Props = { searchParams: Promise<{ service?: string | string[] }> };

export default async function QuotePage({ searchParams }: Props) {
  const { service } = await searchParams;
  const selected = typeof service === 'string' ? findService(service) : undefined;
  const canSend = Boolean(site.whatsappNumber || site.contactEmail);
  if (!canSend) {
    return <PageHeader title={en.quote.title} intro={en.contact.none} />;
  }
  return (
    <>
      <PageHeader title={en.quote.title} intro={en.quote.intro} />
      <div className="shell pb-28">
        <div className="max-w-[42rem]">
          <QuoteForm
            key={selected?.slug}
            serviceTitles={services.map(({ title }) => title)}
            initialService={selected?.title ?? ''}
            whatsappNumber={site.whatsappNumber}
            contactEmail={site.contactEmail}
          />
        </div>
      </div>
    </>
  );
}
