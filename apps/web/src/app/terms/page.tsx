import { LegalArticle } from '@/components/legal-article';
import { terms } from '@/content/legal';
import { pageMetadata } from '@/lib/metadata';

export const metadata = {
  ...pageMetadata(terms.title, terms.intro, '/terms'),
  ...(!terms.approved && { robots: { index: false } }),
};

export default function TermsPage() {
  return <LegalArticle page={terms} />;
}
