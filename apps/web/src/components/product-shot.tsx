import Image from 'next/image';
import type { Product } from '@/content/products';
import { en } from '@/messages/en';

interface Props {
  product: Product;
  sizes: string;
}

/** Shows the product in the visitor's theme. The hidden copy is neither announced nor downloaded. */
export function ProductShot({ product, sizes }: Props) {
  const shared = {
    width: 1600,
    height: 900,
    sizes,
    alt: `${en.products.screenshot} ${product.name}`,
  };
  const style = 'h-auto w-full rounded-lg border border-border';
  return (
    <>
      <Image {...shared} src={product.image.light} className={`${style} dark:hidden`} />
      <Image {...shared} src={product.image.dark} className={`${style} hidden dark:block`} />
    </>
  );
}
