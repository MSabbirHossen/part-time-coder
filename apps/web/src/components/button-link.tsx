import Link from 'next/link';
import type { ComponentProps } from 'react';

export const buttonStyles = {
  base: 'inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-base font-semibold transition-colors duration-150',
  primary: 'bg-primary text-primary-foreground hover:bg-primary-hover',
  secondary: 'border border-border-strong text-foreground hover:bg-surface-subtle',
  onBrand: 'bg-white text-brand-ink hover:bg-slate-200',
  onBrandOutline: 'border border-white/50 text-white hover:bg-white/10',
};

type Props = ComponentProps<typeof Link> & { variant?: Exclude<keyof typeof buttonStyles, 'base'> };

export function ButtonLink({ variant = 'primary', className = '', ...props }: Props) {
  return <Link {...props} className={`${buttonStyles.base} ${buttonStyles[variant]} ${className}`} />;
}
