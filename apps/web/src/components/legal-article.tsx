import type { LegalPage } from '@/content/legal';
import { en } from '@/messages/en';
import { PageHeader } from './page-header';

export function LegalArticle({ page }: { page: LegalPage }) {
  const updated = new Date(`${page.updated}T00:00:00Z`).toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'UTC' });
  return (
    <>
      <PageHeader title={page.title} intro={page.intro} />
      <div className="shell pb-28">
        <div className="max-w-[42rem]">
          {!page.approved && <p className="mb-8 rounded-md border-2 border-foreground p-4 font-semibold">{en.legal.draft}</p>}
          <p className="text-muted">
            {en.legal.updated}: <time dateTime={page.updated}>{updated}</time>
          </p>
          {page.sections.map((section) => (
            <section key={section.title} className="mt-9">
              <h2 className="text-2xl font-bold tracking-tight">{section.title}</h2>
              <p className="mt-2 text-lg">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
