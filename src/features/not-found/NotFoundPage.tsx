import { motion } from 'motion/react';

import { notFound } from '@/shared/content';
import { ButtonLink, cn, container, Eyebrow, SymbolPaths } from '@/shared/design-system';
import { cascade, cascadeItem, dashVariants } from '@/shared/motion/tokens';
import { useDraw } from '@/shared/motion/useDraw';
import { Link, usePathname } from '@/shared/router';

import { nearest } from './nearest';

/** Planta sem sujeito: o círculo tracejado vazio e a câmera apontando para ele. */
function EmptyPlan() {
  const draw = useDraw('mount');
  return (
    <div aria-hidden className="relative">
      <motion.svg
        viewBox="0 0 360 280"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="w-full"
        {...draw}
      >
        <motion.path
          d="M300 120a90 90 0 1 1-180 0a90 90 0 1 1 180 0"
          strokeDasharray="7 8"
          variants={dashVariants}
          custom={0}
        />
        <SymbolPaths name="camera" x={150} y={250} size={46} order={2} />
      </motion.svg>
      <p className="mt-2 text-right label">
        <span className="mr-3">B</span>
        {notFound.tag}
      </p>
    </div>
  );
}

/*
 * 404 (06): "404 m" na régua, "OFF THE PLAN.", dois caminhos (home e biblioteca) e a planta sem sujeito. Se o
 * endereço parece um erro de digitação, sugere o mais próximo. O status HTTP 404 vem do nginx; aqui a página
 * ganha noindex (App).
 */
export function NotFoundPage() {
  const path = usePathname();
  const near = nearest(path, Object.keys(notFound.routes));

  return (
    <main id="content" className="min-h-[calc(100svh-3.5rem)] bg-bg plan-grid">
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className={cn(container, 'grid items-end gap-10 py-12 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]')}
      >
        <div>
          <motion.div variants={cascadeItem}>
            <Eyebrow>{notFound.eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1
            variants={cascadeItem}
            className="mt-4 display text-[clamp(3.5rem,1.6rem+7.5vw,9rem)] leading-[0.88]"
          >
            {notFound.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-6 max-w-[34rem] text-body-l">
            {notFound.body}
          </motion.p>
          {near && near !== '/' && (
            <motion.p variants={cascadeItem} className="mt-3 text-body-m">
              {notFound.nearest(near)[0]}{' '}
              <Link href={near} className="font-mono text-highlight underline underline-offset-4">
                {notFound.nearest(near)[1]}
              </Link>
              {notFound.nearest(near)[2]}
            </motion.p>
          )}
          <motion.div variants={cascadeItem} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/">{notFound.home}</ButtonLink>
            <ButtonLink href="/access" variant="outline">
              {notFound.library}
            </ButtonLink>
          </motion.div>
        </div>
        <motion.div variants={cascadeItem} className="max-lg:max-w-[20rem]">
          <EmptyPlan />
        </motion.div>
      </motion.div>
    </main>
  );
}
