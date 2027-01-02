import type { Metadata } from 'next';
import Image from 'next/image';
import { ButtonLink } from '@/components/button-link';
import { FinalCta } from '@/components/final-cta';
import { ProductShot } from '@/components/product-shot';
import { ServiceList } from '@/components/service-list';
import { products } from '@/content/products';
import { services } from '@/content/services';
import { en } from '@/messages/en';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  const [lead, ...rest] = products;
  return (
    <>
      <section className="on-brand bg-brand text-white">
        <div className="shell grid items-center gap-12 pt-14 pb-16 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:pt-24 lg:pb-28">
          <div>
            <h1 className="display-xl">{en.home.title}</h1>
            <p className="body-lg mt-6 max-w-[40rem] text-slate-300">{en.home.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/get-quote" variant="onBrand">
                {en.cta.quote}
              </ButtonLink>
              <ButtonLink href="/products" variant="onBrandOutline">
                {en.cta.products}
              </ButtonLink>
            </div>
          </div>
          <Image
            src="/products/life-os-dark.webp"
            alt={en.home.heroImage}
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 540px, 100vw"
            className="h-auto w-full rounded-lg border border-white/20"
          />
        </div>
      </section>

      <section className="shell band">
        <h2 className="display mb-10">{en.home.servicesTitle}</h2>
        <ServiceList services={services} />
      </section>

      <section className="bg-surface-subtle">
        <div className="shell band">
          <h2 className="display">{en.home.productsTitle}</h2>
          <p className="body-lg mt-4 max-w-[40rem] text-muted">{en.home.productsIntro}</p>
          {lead && (
            <div className="mt-12 grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] lg:gap-14">
              <ProductShot product={lead} sizes="(min-width: 1024px) 720px, 100vw" />
              <div>
                <h3 className="text-2xl font-bold tracking-tight">{lead.name}</h3>
                <p className="mt-3 text-lg text-muted">{lead.summary}</p>
              </div>
            </div>
          )}
          <div className="mt-14 grid gap-12 md:grid-cols-2">
            {rest.map((product) => (
              <div key={product.id}>
                <ProductShot product={product} sizes="(min-width: 768px) 560px, 100vw" />
                <h3 className="mt-6 text-2xl font-bold tracking-tight">{product.name}</h3>
                <p className="mt-2 text-lg text-muted">{product.summary}</p>
              </div>
            ))}
          </div>
          <ButtonLink href="/products" variant="secondary" className="mt-12">
            {en.cta.products}
          </ButtonLink>
        </div>
      </section>

      <section className="shell band">
        <h2 className="display">{en.home.processTitle}</h2>
        <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {en.home.process.map((step) => (
            <li key={step.title} className="border-t-2 border-foreground pt-5">
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <FinalCta />
    </>
  );
}
