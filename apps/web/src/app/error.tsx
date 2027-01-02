'use client';

import { buttonStyles } from '@/components/button-link';
import { PageHeader } from '@/components/page-header';
import { en } from '@/messages/en';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <>
      <PageHeader title={en.error.title} intro={en.error.body} />
      <div className="shell pb-28">
        <button type="button" onClick={reset} className={`${buttonStyles.base} ${buttonStyles.primary}`}>
          {en.error.retry}
        </button>
      </div>
    </>
  );
}
