import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { PlusCircleIcon } from './Icons';

/*
 * FAQ item (07): pergunta em Fira SemiBold, ícone + / − em alvo de 44 px, linha de 2 px no topo como divisória
 * da planta. Hover: azul-capa com pergunta em tungstênio. Abre em 200 ms; com reduced motion, sem transição.
 */
export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-t-2 border-line">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="group flex min-h-16 w-full items-center justify-between gap-6 px-3 py-3 text-left font-display text-[1.5rem] leading-[1.15] font-semibold transition-colors duration-(--motion-duration-fast) hover:bg-bg-deep hover:text-highlight md:px-4"
        >
          {q}
          <PlusCircleIcon open={open} className="size-11" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.base, ease: easing.standard }}
          >
            <p className="max-w-[40rem] px-3 pb-6 text-body-m text-text-soft-on-bg md:px-4">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Lista de FAQ (06): um item aberto por vez, o primeiro já aberto. */
export function FaqList({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={cn('border-b-2 border-line', className)}>
      {items.map((it, i) => (
        <FaqItem key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </div>
  );
}
