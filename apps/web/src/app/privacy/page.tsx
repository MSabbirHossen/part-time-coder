import { LegalArticle } from '@/components/legal-article';
import { privacy } from '@/content/legal';
import { pageMetadata } from '@/lib/metadata';

export const metadata = {
  ...pageMetadata(privacy.title, privacy.intro, '/privacy'),
  ...(!privacy.approved && { robots: { index: false } }),
};

export default function PrivacyPage() {
  return <LegalArticle page={privacy} />;
}
