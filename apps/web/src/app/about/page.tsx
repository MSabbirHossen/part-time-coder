import { FinalCta } from '@/components/final-cta';
import { PageHeader } from '@/components/page-header';
import { pageMetadata } from '@/lib/metadata';
import { en } from '@/messages/en';

export const metadata = pageMetadata(en.about.title, en.about.intro, '/about');

export default function AboutPage() {
  return (
    <>
      <PageHeader title={en.about.title} intro={en.about.intro} />
      <div className="shell pb-20">
        <div className="max-w-[42rem] space-y-5 text-lg">
          {en.about.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            <a href="https://msabbirhossen.github.io/" className="font-semibold text-link underline underline-offset-4">
              {en.about.founder}
            </a>
          </p>
        </div>
        <h2 className="display mt-20">{en.about.valuesTitle}</h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {en.about.values.map((value) => (
            <li key={value.title} className="border-t-2 border-foreground pt-5">
              <h3 className="text-xl font-bold">{value.title}</h3>
              <p className="mt-2 text-muted">{value.body}</p>
            </li>
          ))}
        </ul>
      </div>
      <FinalCta />
    </>
  );
}
