import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { cascade, cascadeItem } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { container } from './Section';

/** Página curta (legais, estados): entra em cascata, 60 ms entre blocos. `tone="light"` = fundo claro com tinta. */
export function ShortPage({
  children,
  className,
  stateKey,
  tone = 'cobalt',
}: {
  children: ReactNode;
  className?: string;
  stateKey?: string;
  tone?: 'cobalt' | 'light';
}) {
  return (
    <main
      id="content"
      className={cn(
        'min-h-[calc(100svh-3.5rem)]',
        tone === 'light' ? 'on-light bg-surface-page text-ink' : 'bg-bg plan-grid',
      )}
    >
      <motion.div
        key={stateKey}
        variants={cascade}
        initial="hidden"
        animate="shown"
        className={cn(container, 'pt-12 pb-16 md:pt-20 md:pb-24', className)}
      >
        {children}
      </motion.div>
    </main>
  );
}

const items = { div: motion.div, p: motion.p, h1: motion.h1, ol: motion.ol, ul: motion.ul } as const;

ShortPage.Item = function Item({
  as = 'div',
  className,
  children,
}: {
  as?: keyof typeof items;
  className?: string;
  children: ReactNode;
}) {
  const Tag = items[as];
  return (
    <Tag variants={cascadeItem} className={className}>
      {children}
    </Tag>
  );
};
