import { motion, useReducedMotion } from 'motion/react';
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';
import { ArrowIcon } from './Icons';

/*
 * Button (07): Light no cobalto (padrão do site; hover e pressed em tungstênio) · Outline como ação secundária no
 * cobalto · Cobalt no branco (checkout, biblioteca). Altura 56 (L), alvo ≥ 44, cantos retos. Troca de cor em
 * fast 120. Loading troca o rótulo por "Processing…" e trava o clique.
 */
export type Variant = 'light' | 'outline' | 'cobalt' | 'outline-light';
type Size = 'l' | 'm';

const base =
  'inline-flex items-center justify-center gap-2.5 rounded-none text-center font-sans font-semibold select-none transition-[background-color,color,border-color] duration-(--motion-duration-fast) ease-(--motion-ease-standard) aria-disabled:pointer-events-none disabled:pointer-events-none';

const sizes: Record<Size, string> = {
  l: 'min-h-14 px-7 text-button',
  m: 'min-h-12 px-5 text-button-m',
};

const variants: Record<Variant, string> = {
  light:
    'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-pressed disabled:bg-disabled aria-disabled:bg-primary',
  outline:
    'border-2 border-line text-text-on-bg hover:bg-bg-deep active:bg-accent-pressed disabled:border-disabled disabled:text-disabled',
  cobalt:
    'on-light bg-accent text-on-accent hover:bg-accent-hover active:bg-accent-pressed disabled:bg-disabled-light disabled:text-disabled-text',
  'outline-light':
    'on-light border-2 border-accent text-accent hover:bg-surface-tint active:bg-disabled disabled:border-disabled disabled:text-disabled-text',
};

/** Ícone de "Processing…" (07): um quarto de lua girando; com "reduzir movimento" fica parado. */
export function Spinner({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      className={cn('size-5 shrink-0', className)}
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
    >
      <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5" />
      <path d="M12 8a4 4 0 0 0 0 8" />
    </motion.svg>
  );
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = 'light',
  size = 'l',
  loading = false,
  className,
  children,
  ...rest
}: Common & { loading?: boolean; ref?: Ref<HTMLButtonElement> } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(base, sizes[size], variants[variant], loading && 'cursor-progress', className)}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'light',
  size = 'l',
  className,
  href,
  children,
  ...rest
}: Common & {
  href: string;
  id?: string;
  download?: boolean | string;
  'aria-label'?: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}

/** Link de texto com seta: sublinhado, área mínima de 44 px. */
export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-1 underline-offset-[5px] hover:decoration-2',
        className,
      )}
    >
      {children}
      <ArrowIcon className="size-4 transition-transform duration-(--motion-duration-fast) group-hover:translate-x-0.5" />
    </Link>
  );
}
