import { ButtonLink } from '@/components/button-link';
import { PageHeader } from '@/components/page-header';
import { en } from '@/messages/en';

export const metadata = { title: en.notFound.title };

export default function NotFound() {
  return (
    <>
      <PageHeader title={en.notFound.title} intro={en.notFound.body} />
      <div className="shell pb-28">
        <ButtonLink href="/">{en.notFound.home}</ButtonLink>
      </div>
    </>
  );
}
