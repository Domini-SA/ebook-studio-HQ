import { motion } from 'motion/react';

import type { Symbol } from '@/shared/catalog';
import { DIMMED, duration, easing } from '@/shared/motion/tokens';
import { useDraw } from '@/shared/motion/useDraw';

import { cn } from '../cn';
import { SymbolPaths } from './PlanSymbol';

/** Onde cada peça fica na miniatura (vista de cima: luz à esquerda, sujeito no meio, câmera embaixo). */
const MINI: Record<Symbol, [number, number]> = {
  softbox: [20, 17],
  subject: [55, 36],
  camera: [55, 59],
  reflector: [80, 36],
  strip: [93, 17],
  hard: [92, 56],
};

export function miniLayout(symbols: Symbol[]) {
  const seen = new Map<Symbol, number>();
  return symbols.map((name) => {
    const n = seen.get(name) ?? 0;
    seen.set(name, n + 1);
    const [x, y] = MINI[name];
    return { name, x: x + n * 26, y };
  });
}

/** Miniatura da planta (07, Content row): a miniatura identifica o setup, sem numeração corrida. */
export function MiniPlan({ symbols, className }: { symbols: Symbol[]; className?: string }) {
  const draw = useDraw();
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 110 72"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      className={cn('block border-2 border-current', className)}
      {...draw}
    >
      {miniLayout(symbols).map((p, i) => (
        <SymbolPaths
          key={`${p.name}${i}`}
          name={p.name}
          x={p.x}
          y={p.y}
          size={17}
          order={p.name === 'subject' ? 0 : 1}
        />
      ))}
    </motion.svg>
  );
}

/*
 * Content row — setup do ebook (07): miniatura da planta, nome do setup, razão e medida. Hover ou zona ativa:
 * fundo azul-capa e título em tungstênio; as outras linhas recuam quando uma zona da planta está em foco.
 * Abaixo de 768 a coluna de medida desce para baixo do texto.
 */
export function SetupRow({
  title,
  why,
  measure,
  page,
  symbols,
  state = 'idle',
  headingLevel = 'h3',
}: {
  title: string;
  why: string;
  measure: string;
  page: string;
  symbols: Symbol[];
  state?: 'idle' | 'active' | 'dimmed';
  headingLevel?: 'h3' | 'h4';
}) {
  const H = headingLevel;
  const active = state === 'active';
  return (
    <motion.div
      className={cn(
        'group grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-x-4 gap-y-1 border-b border-line/40 px-3 py-3.5 transition-colors duration-(--motion-duration-callout) hover:bg-bg-deep sm:grid-cols-[6.5rem_minmax(0,1fr)_auto] sm:items-center',
        active && 'bg-bg-deep',
      )}
      animate={{ opacity: state === 'dimmed' ? DIMMED : 1 }}
      transition={{ duration: duration.callout, ease: easing.standard }}
    >
      <MiniPlan
        symbols={symbols}
        className={cn(
          'row-span-2 w-full transition-colors group-hover:text-highlight sm:row-span-1',
          active && 'text-highlight',
        )}
      />
      <div className="min-w-0">
        <H
          className={cn(
            'font-display text-h4 font-semibold transition-colors group-hover:text-highlight',
            active && 'text-highlight',
          )}
        >
          {title}
        </H>
        <p className="mt-0.5 text-body-s text-text-soft-on-bg">{why}</p>
      </div>
      <p className="col-start-2 label leading-[1.6] sm:col-start-3 sm:text-right">
        <span className="block">{measure}</span>
        <span className="block text-highlight">{page}</span>
      </p>
    </motion.div>
  );
}
