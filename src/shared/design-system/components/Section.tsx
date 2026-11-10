import type { ReactNode } from 'react';

import { cn } from '../cn';

// 07: 1440 margem 64 · 1024 margem 40 · 768 margem 32 · 390 margem 20.
export const container = 'mx-auto w-full max-w-[90rem] px-5 md:px-8 lg:px-10 2xl:px-16';

/**
 * Seção da home. `meter` liga a seção à régua (07, "Régua acompanha o scroll"): quando ela cruza o meio da tela,
 * o marcador vai para esse metro.
 */
export function Section({
  id,
  meter,
  className,
  labelledBy,
  children,
  inner,
}: {
  id?: string;
  meter?: number;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
  inner?: string;
}) {
  return (
    <section id={id} data-meter={meter} aria-labelledby={labelledBy} className={cn('relative', className)}>
      <div className={cn(container, 'py-16 md:py-24', inner)}>{children}</div>
    </section>
  );
}

/** Rótulo de seção (Label/Mono). `tone`: tungstênio no cobalto, cobalto no branco. */
export function Eyebrow({
  children,
  tone = 'highlight',
  className,
}: {
  children: ReactNode;
  tone?: 'highlight' | 'accent' | 'plain';
  className?: string;
}) {
  return (
    <p className={cn('label', tone === 'highlight' && 'text-highlight', tone === 'accent' && 'text-accent', className)}>
      {children}
    </p>
  );
}

/** Título em linhas (o Figma quebra cada título de propósito); vira uma frase só para o leitor de tela. */
export function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={l} className="block">
          {l}
          {i < lines.length - 1 && <span className="sr-only"> </span>}
        </span>
      ))}
    </>
  );
}
