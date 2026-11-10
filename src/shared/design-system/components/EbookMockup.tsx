import { motion, useReducedMotion, type MotionValue } from 'motion/react';

import type { Ebook } from '@/shared/catalog';
import { easing } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { SymbolIcon } from './PlanSymbol';

/*
 * Ebook mockup (07, assinatura): 3D em vetor, capa azul-capa (#04264F), lombada e páginas em traço. Sem sombra:
 * a profundidade é só a lombada e o maço de páginas. Gira até 4° quando a seção entra; com reduced-motion fica reto.
 * O texto da capa escala pela largura do mockup (cqw), então serve do herói à miniatura da biblioteca.
 */
export function EbookMockup({
  ebook,
  className,
  tilt = 0,
  rotate,
  label,
}: {
  ebook: Ebook;
  className?: string;
  /** Giro final (graus) quando o mockup entra na tela. */
  tilt?: number;
  /** Giro ligado à rolagem (herói). Tem precedência sobre `tilt`. */
  rotate?: MotionValue<number>;
  /** Nome para leitor de tela; sem ele o mockup é decorativo. */
  label?: string;
}) {
  const reduce = useReducedMotion();
  const a11y = label ? { role: 'img' as const, 'aria-label': label } : { 'aria-hidden': true as const };

  return (
    <motion.div
      {...a11y}
      className={cn('@container relative aspect-[260/320] w-full select-none', className)}
      style={rotate && !reduce ? { rotate } : undefined}
      initial={rotate ? undefined : { rotate: 0 }}
      whileInView={rotate || reduce ? undefined : { rotate: tilt }}
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      transition={{ duration: 0.6, ease: easing.standard, delay: 0.2 }}
    >
      <svg viewBox="0 0 260 320" className="absolute inset-0 size-full overflow-visible" fill="none">
        {/* Maço de páginas embaixo e à direita */}
        <path d="M2 306h226l30-14H32z" className="fill-surface-tint stroke-line" strokeWidth="2" />
        <path d="M14 300.5h214l18-8.5M24 296h205" className="stroke-disabled" strokeWidth="1.25" />
        {/* Lombada */}
        <path d="M2 16 32 2v290L2 306z" className="fill-ink stroke-line" strokeWidth="2" strokeLinejoin="round" />
        {/* Capa */}
        <path d="M32 2h226v290H32z" className="fill-bg-deep stroke-line" strokeWidth="2" />
      </svg>
      <div className="absolute top-[0.6%] left-[12.3%] flex h-[90.6%] w-[86.9%] flex-col p-[8%] text-text-on-bg">
        <p className="display text-[15cqw] leading-[0.92]">
          {ebook.cover.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <div className="mt-auto flex items-center gap-[4.5cqw]">
          {ebook.symbols.map((s) => (
            <SymbolIcon key={s} name={s} className="size-[9cqw]" />
          ))}
        </div>
        <p className="mt-[5cqw] font-mono text-[4.6cqw] leading-none text-highlight uppercase">{ebook.coverNote}</p>
      </div>
    </motion.div>
  );
}
