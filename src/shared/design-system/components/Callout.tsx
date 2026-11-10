import { motion } from 'motion/react';

import type { CalloutText } from '@/shared/content';
import { DIMMED, duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';

export type CalloutState = 'idle' | 'active' | 'dimmed';

/*
 * Callout (07, assinatura): letra da peça, medida e a razão da luz, com fio de 2 px à esquerda. Hover, foco ou
 * toque numa peça: ela fica Active (rótulo em tungstênio) e as outras recuam para 40% em 240 ms. O texto existe
 * sempre no DOM; a planta é que é decorativa.
 */
export function Callout({
  text,
  state = 'idle',
  onActive,
  className,
}: {
  text: CalloutText;
  state?: CalloutState;
  /** Liga a interação: sem ele a chamada é só texto. */
  onActive?: (on: boolean) => void;
  className?: string;
}) {
  const inner = (
    <>
      <span className={cn('block label transition-colors', state === 'active' && 'text-highlight')}>
        <span aria-hidden className="mr-3">
          {text.tag}
        </span>
        {text.name}
      </span>
      <span className="mt-1.5 block text-body-m leading-[1.4]">{text.body}</span>
    </>
  );

  return (
    <motion.div
      className={cn('border-l-2 border-line pl-3.5', className)}
      animate={{ opacity: state === 'dimmed' ? DIMMED : 1 }}
      transition={{ duration: duration.callout, ease: easing.standard }}
    >
      {onActive ? (
        <button
          type="button"
          aria-pressed={state === 'active'}
          className="block w-full py-1 text-left"
          onPointerEnter={(e) => e.pointerType === 'mouse' && onActive(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && onActive(false)}
          onFocus={() => onActive(true)}
          onBlur={() => onActive(false)}
          // Toque: liga a peça; desliga ao tocar fora (blur).
          onClick={() => onActive(true)}
        >
          {inner}
        </button>
      ) : (
        <p className="py-1">{inner}</p>
      )}
    </motion.div>
  );
}

/** Estado de cada chamada a partir da peça ativa. */
export const calloutState = (tag: string, active: string | null): CalloutState =>
  active === null ? 'idle' : active === tag ? 'active' : 'dimmed';
