import type { ReactNode } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';
import { ButtonLink } from './Button';

/*
 * Price tag — carimbo técnico (07): o carimbo da planta é a etiqueta de compra. Traço de 2 px, título em Fira,
 * campos em mono, preço em tungstênio e o CTA Light dentro do carimbo. Variante compacta (mobile e coluna estreita):
 * a ficha vira uma linha de metadados.
 */
export function PriceStamp({
  title,
  cells,
  meta,
  price,
  notes,
  side,
  cta,
  ctaId,
  id,
  headingLevel = 'h2',
  className,
}: {
  title: string;
  /** Campos da ficha: [rótulo, valor]. Sem eles, usa `meta` numa linha só. */
  cells?: [string, string][];
  meta?: string;
  price: string;
  notes: string[];
  side?: { lines: string[]; href: string };
  cta: { label: string; href: string };
  ctaId?: string;
  id?: string;
  headingLevel?: 'h2' | 'h3';
  className?: string;
}) {
  const H = headingLevel;
  return (
    <div id={id} className={cn('border-2 border-line bg-bg', className)}>
      <H className="px-4 pt-3.5 pb-3 display text-[clamp(1.5rem,1.3rem+0.8vw,2rem)] leading-[1.05] md:px-5">{title}</H>
      {/* Com ficha e metadados, a ficha aparece a partir de 768 e a linha de metadados no mobile (07, compacto). */}
      {meta && <p className={cn('-mt-1 px-4 pb-1 label text-text-soft-on-bg', cells && 'md:hidden')}>{meta}</p>}
      {cells && (
        <dl className={cn('grid grid-cols-3 border-t-2 border-line', meta && 'max-md:hidden')}>
          {cells.map(([k, v], i) => (
            <div key={k} className={cn('px-4 py-2.5 md:px-5', i > 0 && 'border-l-2 border-line')}>
              <dt className="label text-text-soft-on-bg">{k}</dt>
              <dd className="mt-1 font-mono text-label-strong font-medium uppercase">{v}</dd>
            </div>
          ))}
        </dl>
      )}
      <div
        className={cn(
          'px-4 pt-3 pb-4 md:px-5',
          cells && (meta ? 'md:border-t-2 md:border-line' : 'border-t-2 border-line'),
        )}
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="display text-price-l text-highlight">{price}</p>
          <p className="label leading-[1.45]">
            {notes.map((n) => (
              <span key={n} className="block">
                {n}
              </span>
            ))}
          </p>
          {side && (
            <Link
              href={side.href}
              className="ml-auto inline-flex min-h-11 items-center text-right label leading-[1.45] underline underline-offset-4 hover:text-highlight max-md:hidden"
            >
              <span>
                {side.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </span>
            </Link>
          )}
        </div>
        <ButtonLink id={ctaId} href={cta.href} className="mt-4 w-full">
          {cta.label}
        </ButtonLink>
      </div>
    </div>
  );
}

/** Linha do resumo/recibo em mono: rótulo à esquerda, valor à direita. */
export function StampRow({ k, children, className }: { k: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn('grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)] border-t-2 border-line', className)}>
      <dt className="px-4 py-2.5 label text-text-soft-on-bg">{k}</dt>
      <dd className="border-l-2 border-line px-4 py-2.5 font-mono text-label-strong font-medium uppercase">
        {children}
      </dd>
    </div>
  );
}
