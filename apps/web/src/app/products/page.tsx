import { ArrowUpRight } from 'lucide-react';
import { FinalCta } from '@/components/final-cta';
import { PageHeader } from '@/components/page-header';
import { ProductShot } from '@/components/product-shot';
import { products } from '@/content/products';
import { pageMetadata } from '@/lib/metadata';
import { en } from '@/messages/en';

export const metadata = pageMetadata(en.products.title, en.products.intro, '/products');

export default function ProductsPage() {
  return (
    <>
      <PageHeader title={en.products.title} intro={en.products.intro} />
      <div className="shell space-y-20 pb-24">
        {products.map((product) => (
          <article key={product.id} className="grid gap-8 border-t border-border-strong pt-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14">
            <ProductShot product={product} sizes="(min-width: 1024px) 680px, 100vw" />
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{product.name}</h2>
              <p className="mt-2 font-semibold text-link">{en.products.status[product.status]}</p>
              <p className="mt-4 text-lg text-muted">{product.summary}</p>
              <ul className="mt-5 list-disc space-y-2 ps-5">
                {product.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 items-center gap-1.5 font-semibold text-link underline underline-offset-4"
              >
                {en.products.visit} {product.name}
                <ArrowUpRight aria-hidden size={18} />
                <span className="sr-only">{en.products.newTab}</span>
              </a>
            </div>
          </article>
        ))}
      </div>
      <FinalCta />
    </>
  );
}
