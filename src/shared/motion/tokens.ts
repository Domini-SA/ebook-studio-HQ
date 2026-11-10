import type { Transition, Variants } from 'motion/react';

// Valores do 07 (motion/duration e motion/easing) em segundos. Só opacidade, transform e traço do SVG.
export const duration = {
  fast: 0.12, // botão, campo, barra fixa
  base: 0.2, // régua, giro do mockup
  callout: 0.24, // chamada ativa / recuo para 40%
  beam: 0.6, // feixe pontilhado até o mockup
  draw: 0.9, // planta se desenha
} as const;

export const easing = {
  standard: [0.2, 0, 0, 1],
  // Traço: começa firme e assenta devagar, como caneta técnica.
  draw: [0.45, 0, 0.15, 1],
  // Feixe: velocidade quase constante, a luz não acelera.
  beam: [0.3, 0, 0.6, 1],
  exit: [0.4, 0, 1, 1],
} as const satisfies Record<string, Transition['ease']>;

/** Atraso entre peças (60 ms no 07). */
export const STAGGER = 0.06;
/** Opacidade das peças que recuam quando outra fica ativa (07, Callout). */
export const DIMMED = 0.4;

// Entrada de seção (07): o texto sobe 12 px com fade, uma vez.
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: easing.standard, delay: i * STAGGER },
  }),
};

/**
 * Traço da planta (07, "Planta se desenha"): do sujeito para fora. `custom` é a ordem da peça a partir do sujeito
 * (0 = sujeito). Com reduced-motion o MotionConfig corta a transição e a planta aparece pronta.
 */
export const drawVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  shown: (i: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: duration.draw, ease: easing.draw, delay: i * 0.12 },
      opacity: { duration: 0.01, delay: i * 0.12 },
    },
  }),
};

/**
 * Traço tracejado: o pathLength do motion reescreve o stroke-dasharray e o tracejado viraria linha cheia. Medidas
 * tracejadas entram com fade, no mesmo tempo da peça.
 */
export const dashVariants: Variants = {
  hidden: { opacity: 0 },
  shown: (i: number = 0) => ({
    opacity: 1,
    transition: { duration: duration.draw * 0.6, ease: easing.draw, delay: 0.25 + i * 0.12 },
  }),
};

/** Ponto do feixe (07, "Feixe até o mockup"): acende em sequência da softbox até o ebook. */
export const beamDotVariants: Variants = {
  hidden: { opacity: 0, scale: 0.4 },
  shown: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.12, ease: easing.beam, delay: i * 0.035 },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.base, ease: easing.standard } },
  exit: { opacity: 0, transition: { duration: duration.fast, ease: easing.exit } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: STAGGER, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.42, ease: easing.standard } },
};
