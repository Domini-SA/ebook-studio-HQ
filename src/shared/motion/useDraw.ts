import { useReducedMotion } from 'motion/react';

/*
 * Props de um SVG que "se desenha" (07). O MotionConfig com reducedMotion="user" só corta transform; pathLength e
 * opacidade continuariam animando. Com reduced-motion a planta tem que vir pronta, então o estado inicial é pulado.
 */
export function useDraw(trigger: 'mount' | 'view' = 'view') {
  const reduce = useReducedMotion();
  if (reduce) return { initial: false as const, animate: 'shown' };
  return trigger === 'mount'
    ? { initial: 'hidden', animate: 'shown' }
    : { initial: 'hidden', whileInView: 'shown', viewport: { once: true, margin: '0px 0px -12% 0px' } };
}
