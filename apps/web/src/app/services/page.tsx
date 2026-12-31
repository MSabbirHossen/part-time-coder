import { FinalCta } from '@/components/final-cta';
import { PageHeader } from '@/components/page-header';
import { ServiceList } from '@/components/service-list';
import { services } from '@/content/services';
import { pageMetadata } from '@/lib/metadata';
import { en } from '@/messages/en';

export const metadata = pageMetadata(en.services.title, en.services.intro, '/services');

export default function ServicesPage() {
  return (
    <>
      <PageHeader title={en.services.title} intro={en.services.intro} />
      <div className="shell pb-24">
        <ServiceList services={services} level="h2" />
      </div>
      <FinalCta />
    </>
  );
}
