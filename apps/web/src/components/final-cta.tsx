import { en } from '@/messages/en';
import { ButtonLink } from './button-link';

export function FinalCta() {
  return (
    <section className="on-brand bg-brand text-white">
      <div className="shell band flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="display">{en.home.finalTitle}</h2>
          <p className="body-lg mt-4 text-slate-300">{en.home.finalBody}</p>
        </div>
        <ButtonLink href="/get-quote" variant="onBrand">
          {en.cta.quote}
        </ButtonLink>
      </div>
    </section>
  );
}
