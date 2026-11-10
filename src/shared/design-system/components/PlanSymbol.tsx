import { motion } from 'motion/react';

import type { Symbol } from '@/shared/catalog';
import { drawVariants } from '@/shared/motion/tokens';

import { cn } from '../cn';

/*
 * Plan symbol (07, assinatura): peças da planta vista de cima numa caixa de 24. Tudo como <path>, para o traço
 * poder se desenhar (pathLength). Traço de 2 px ou mais, nunca menos.
 */
const SUN_RAYS = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
  const r = (a * Math.PI) / 180;
  const p = (d: number) => `${(12 + Math.cos(r) * d).toFixed(2)} ${(12 + Math.sin(r) * d).toFixed(2)}`;
  return `M${p(6.8)}L${p(9.6)}`;
});

export const SYMBOL_PATHS: Record<Symbol, string[]> = {
  subject: ['M20.5 12a8.5 8.5 0 1 1-17 0a8.5 8.5 0 1 1 17 0'],
  softbox: ['M3 6.5h18v11H3z', 'M3 6.5 12 13l9-6.5M3 17.5l7.2-6.1M21 17.5l-7.2-6.1'],
  camera: ['M5 5.5 19.5 12 5 18.5z'],
  reflector: ['M9 3.5Q17.5 12 9 20.5'],
  strip: ['M9.5 3h5v18h-5z', 'M9.5 3l5 18'],
  hard: ['M16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0', ...SUN_RAYS],
};

/** Ícone estático (legenda do rodapé, linhas de conteúdo, capa). */
export function SymbolIcon({ name, className }: { name: Symbol; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="miter"
      strokeLinecap="round"
      className={cn('size-6 shrink-0', className)}
    >
      {SYMBOL_PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/**
 * Peça dentro de uma planta maior (SVG pai com initial/whileInView): posicionada em (x, y) com lado `size`.
 * O traço compensa a escala para continuar com 2 px. `order` = distância do sujeito na ordem do desenho.
 */
export function SymbolPaths({
  name,
  x,
  y,
  size = 24,
  order = 0,
  stroke = 2,
}: {
  name: Symbol;
  x: number;
  y: number;
  size?: number;
  order?: number;
  stroke?: number;
}) {
  const s = size / 24;
  return (
    <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${s})`} strokeWidth={stroke / s}>
      {SYMBOL_PATHS[name].map((d) => (
        <motion.path key={d} d={d} variants={drawVariants} custom={order} />
      ))}
    </g>
  );
}
