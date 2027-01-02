import { ButtonLink, buttonStyles } from '@/components/button-link';
import { PageHeader } from '@/components/page-header';
import { pageMetadata } from '@/lib/metadata';
import { site } from '@/lib/site';
import { en } from '@/messages/en';

export const metadata = pageMetadata(en.contact.title, en.contact.intro, '/contact');

export default function ContactPage() {
  const secondary = `${buttonStyles.base} ${buttonStyles.secondary}`;
  return (
    <>
      <PageHeader title={en.contact.title} intro={en.contact.intro} />
      <div className="shell flex flex-wrap items-center gap-3 pb-28">
        <ButtonLink href="/get-quote">{en.cta.quote}</ButtonLink>
        {site.whatsappNumber && (
          <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className={secondary}>
            {en.contact.whatsapp}
            <span className="sr-only">{en.products.newTab}</span>
          </a>
        )}
        {site.contactEmail && (
          <a href={`mailto:${site.contactEmail}`} className={secondary}>
            {en.contact.email}
          </a>
        )}
        {!site.whatsappNumber && !site.contactEmail && <p className="w-full text-muted">{en.contact.none}</p>}
      </div>
    </>
  );
}
