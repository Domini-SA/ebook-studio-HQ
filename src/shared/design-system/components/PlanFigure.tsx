import { motion, type MotionValue } from 'motion/react';
import type { PointerEvent } from 'react';

import type { Ebook } from '@/shared/catalog';
import { beamDotVariants, DIMMED, drawVariants, dashVariants, duration, easing } from '@/shared/motion/tokens';
import { useDraw } from '@/shared/motion/useDraw';

import { cn } from '../cn';
import { EbookMockup } from './EbookMockup';

export type Piece = 'A' | 'B' | 'C';

// Planta do herói numa caixa de 760 × 560: sujeito no centro, softbox (A) à esquerda, câmera (B) embaixo,
// rebatedor (C) à direita. O ebook fica onde o sujeito estaria.
const W = 760;
const H = 560;
const SUBJECT = { x: 430, y: 290, r: 214 };
const MOCK = { w: 268, h: 330 };

/** Pontos do feixe: três fileiras da frente da softbox até a borda esquerda do mockup. */
const BEAM_ROWS: [number, number, number, number][] = [
  [214, 150, 314, 198],
  [222, 176, 314, 244],
  [206, 204, 312, 292],
];
const beamDots = BEAM_ROWS.flatMap(([x1, y1, x2, y2], row) => {
  const n = Math.round(Math.hypot(x2 - x1, y2 - y1) / 16);
  return Array.from({ length: n + 1 }, (_, i) => ({
    key: `${row}-${i}`,
    cx: x1 + ((x2 - x1) * i) / n,
    cy: y1 + ((y2 - y1) * i) / n,
    i,
  }));
});

const circle = ({ x, y, r }: { x: number; y: number; r: number }) =>
  `M${x + r} ${y}a${r} ${r} 0 1 1 ${-2 * r} 0a${r} ${r} 0 1 1 ${2 * r} 0`;

/*
 * Planta da luz (07, "Planta se desenha" + "Feixe até o mockup"): o traço sai do sujeito para fora em 900 ms, depois
 * os pontos do feixe acendem da softbox até o ebook (600 ms). Peça ativa (hover/foco/toque numa chamada ou na
 * própria peça) fica cheia e as outras recuam para 40%. A planta é decorativa (aria-hidden): cada chamada
 * existe como texto ao lado. Com reduced-motion já vem desenhada.
 */
export function PlanFigure({
  ebook,
  active = null,
  onPiece,
  rotate,
  trigger = 'mount',
  className,
}: {
  ebook: Ebook;
  active?: Piece | null;
  onPiece?: (p: Piece | null) => void;
  rotate?: MotionValue<number>;
  trigger?: 'mount' | 'view';
  className?: string;
}) {
  const draw = useDraw(trigger);
  const op = (p: Piece) => ({
    animate: { opacity: active && active !== p ? DIMMED : 1 },
    transition: { duration: duration.callout, ease: easing.standard },
  });
  const hover = (p: Piece) =>
    onPiece && {
      onPointerEnter: (e: PointerEvent) => e.pointerType === 'mouse' && onPiece(p),
      onPointerLeave: (e: PointerEvent) => e.pointerType === 'mouse' && onPiece(null),
    };

  return (
    <div className={cn('relative aspect-[760/560] w-full', className)}>
      <motion.svg
        aria-hidden
        viewBox={`0 0 ${W} ${H}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute inset-0 size-full overflow-visible text-line"
        {...draw}
      >
        {/* Eixo central tracejado */}
        <motion.path
          d={`M${SUBJECT.x} 0V${H}`}
          strokeDasharray="5 7"
          variants={{ hidden: { opacity: 0 }, shown: { opacity: 0.9, transition: { duration: 0.6, delay: 0.1 } } }}
        />
        {/* Sujeito */}
        <motion.path d={circle(SUBJECT)} variants={drawVariants} custom={0} />

        {/* A — softbox e feixe */}
        <motion.g {...op('A')} {...hover('A')}>
          <rect x="40" y="110" width="200" height="150" fill="transparent" stroke="none" />
          <g transform="rotate(-27 140 186)">
            <motion.path d="M66 146h148v80H66z" variants={drawVariants} custom={2} />
            <motion.path d="M66 146l148 80M214 146 66 226" variants={drawVariants} custom={3} />
          </g>
          <g className="fill-highlight" stroke="none">
            {beamDots.map((d) => (
              <motion.circle key={d.key} cx={d.cx} cy={d.cy} r="3.2" variants={beamDotVariants} custom={22 + d.i} />
            ))}
          </g>
        </motion.g>

        {/* B — câmera, 2.4 m */}
        <motion.g {...op('B')} {...hover('B')}>
          <rect x="70" y="360" width="250" height="130" fill="transparent" stroke="none" />
          <motion.path d="M96 414 158 382l12 70z" variants={drawVariants} custom={2} />
          <motion.path d="M178 412 300 372" strokeDasharray="7 7" variants={dashVariants} custom={3} />
        </motion.g>

        {/* C — rebatedor */}
        <motion.g {...op('C')} {...hover('C')}>
          <rect x="660" y="100" width="90" height="170" fill="transparent" stroke="none" />
          <motion.path d="M684 118Q738 182 700 252" strokeWidth="2.5" variants={drawVariants} custom={3} />
        </motion.g>
      </motion.svg>

      <motion.div
        className="absolute"
        style={{
          left: `${((SUBJECT.x - MOCK.w / 2) / W) * 100}%`,
          top: `${((SUBJECT.y - MOCK.h / 2) / H) * 100}%`,
          width: `${(MOCK.w / W) * 100}%`,
        }}
        initial={draw.initial === false ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easing.standard, delay: 0.35 }}
      >
        <EbookMockup ebook={ebook} rotate={rotate} />
      </motion.div>
    </div>
  );
}
